"""Import completed owned voiceover receipts; signed URLs never enter the repo."""
import json,hashlib,pathlib,sys,urllib.request,subprocess
rows=json.loads(pathlib.Path(sys.argv[1]).read_text())
root=pathlib.Path(__file__).resolve().parents[1]
out=root/'dist/audio/lessons';out.mkdir(parents=True,exist_ok=True)
receipt_path=root/'docs/narration-receipts.json'
receipts=json.loads(receipt_path.read_text()) if receipt_path.exists() else {}
for row in rows:
    key=f"{row['id']}-{row['locale']}";target=out/f'{key}.mp3'
    if not target.exists() or hashlib.sha256(target.read_bytes()).hexdigest()!=row['sha256']:
        with urllib.request.urlopen(row['downloadUrl'],timeout=40) as r: payload=r.read()
        if hashlib.sha256(payload).hexdigest()!=row['sha256']:raise ValueError('Checksum mismatch')
        target.write_bytes(payload)
    subprocess.run(['ffmpeg','-v','error','-i',str(target),'-f','null','-'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
    receipts[key]={k:row[k] for k in ['jobId','durationSeconds','finalSpeed','speedApplied','playbackRate','sha256','bytes']}
    receipts[key]['src']=f'audio/lessons/{key}.mp3'
    print(key,round(row['durationSeconds'],2),'seconds, checksum and decode verified')
receipt_path.write_text(json.dumps(receipts,indent=2)+'\n')
(root/'dist/kids-recordings.js').write_text('export const lessonRecordings='+json.dumps({key:{k:v[k] for k in ['src','durationSeconds','playbackRate','finalSpeed']} for key,v in receipts.items()},separators=(',',':'))+';\n')
