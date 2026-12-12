"""Import completed owned voiceover receipts; signed URLs never enter the repo."""
import json,hashlib,pathlib,sys,urllib.request,subprocess
rows=json.loads(pathlib.Path(sys.argv[1]).read_text())
root=pathlib.Path(__file__).resolve().parents[1]
out=root/'dist/audio/lessons';out.mkdir(parents=True,exist_ok=True)
receipt_path=root/'docs/narration-receipts.json'
receipts=json.loads(receipt_path.read_text()) if receipt_path.exists() else {}
for row in rows:
    key=f"{row['id']}-{row['locale']}";target=out/f'{key}.mp3'
    assert row['locale'] in ['hi','gu'] and row['finalSpeed']==1.1 and row['playbackRate']==1 and row['speedApplied']
    if key in receipts and receipts[key]['sha256']!=row['sha256']:
        raise ValueError('A completed original already exists; do not replace it.')
    if not target.exists() or hashlib.sha256(target.read_bytes()).hexdigest()!=row['sha256']:
        with urllib.request.urlopen(row['downloadUrl'],timeout=40) as r: payload=r.read()
        if hashlib.sha256(payload).hexdigest()!=row['sha256']:raise ValueError('Checksum mismatch')
        if len(payload)!=row['bytes']:raise ValueError('Byte count mismatch')
        target.write_bytes(payload)
    subprocess.run(['ffmpeg','-v','error','-i',str(target),'-f','null','-'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
    receipts[key]={k:row[k] for k in ['jobId','durationSeconds','finalSpeed','speedApplied','playbackRate','sha256','bytes']}
    receipts[key]['src']=f'audio/lessons/{key}.mp3'
    print(key,round(row['durationSeconds'],2),'seconds, checksum and decode verified')
receipt_temp=receipt_path.with_suffix('.tmp');receipt_temp.write_text(json.dumps(receipts,indent=2)+'\n');receipt_temp.replace(receipt_path)
manifest_temp=root/'dist/kids-recordings.tmp';manifest_temp.write_text('export const lessonRecordings='+json.dumps({key:{k:v[k] for k in ['src','durationSeconds','playbackRate','finalSpeed']} for key,v in receipts.items()},separators=(',',':'))+';\n')
manifest_temp.replace(root/'dist/kids-recordings.js')
