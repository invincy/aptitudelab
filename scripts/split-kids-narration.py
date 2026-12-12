"""Import a production batch only when clear paragraph pauses prove its boundaries.

Input is a private MCP receipt in scratch: recording metadata, parts and locale.
The original batch remains in the owned recording service. No signed URL is saved.
"""
import json,pathlib,sys,urllib.request,hashlib,subprocess,re,tempfile
root=pathlib.Path(__file__).resolve().parents[1]
row=json.loads(pathlib.Path(sys.argv[1]).read_text());r=row['recording'];parts=row['parts'];locale=row['locale']
assert locale in ['hi','gu'] and 1<len(parts)<=5
assert r['finalSpeed']==1.1 and r['playbackRate']==1 and r['speedApplied']
folder=root/'dist/audio/lessons';folder.mkdir(parents=True,exist_ok=True)
receipt_path=root/'docs/narration-receipts.json';receipts=json.loads(receipt_path.read_text())
for id in parts:
    assert re.fullmatch('[a-z]+',id)
    if f'{id}-{locale}' in receipts:raise ValueError('A completed original already exists; do not replace it.')
def duration(file):
    return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(file)]))
with tempfile.TemporaryDirectory(prefix='kids-narration-') as temp:
    source=pathlib.Path(temp)/'batch.mp3'
    with urllib.request.urlopen(r['downloadUrl'],timeout=45) as response:payload=response.read()
    assert hashlib.sha256(payload).hexdigest()==r['sha256'];source.write_bytes(payload)
    full_duration=duration(source)
    decoded=subprocess.run(['ffmpeg','-hide_banner','-i',str(source),'-af','silencedetect=noise=-42dB:d=1.25','-f','null','-'],capture_output=True,text=True,check=True)
    pending=None;gaps=[]
    for line in decoded.stderr.splitlines():
        start=re.search(r'silence_start: ([0-9.]+)',line);end=re.search(r'silence_end: ([0-9.]+)',line)
        if start:pending=float(start.group(1))
        if end and pending is not None:
            last=float(end.group(1))
            if pending>.5 and last<full_duration-.5 and last-pending>=2:gaps.append((pending,last))
            pending=None
    if len(gaps)!=len(parts)-1:
        raise ValueError(f'Expected {len(parts)-1} unambiguous paragraph pauses; found {len(gaps)}. No lesson clips were imported.')
    ranges=[(0,gaps[0][0]+.12)]+[(gaps[i-1][1]-.12,gaps[i][0]+.12) for i in range(1,len(gaps))]+[(gaps[-1][1]-.12,full_duration)]
    assert len(ranges)==len(parts) and all(5<=end-start<=65 for start,end in ranges),'Implausible lesson boundary'
    for id,(start,end) in zip(parts,ranges):
        target=folder/f'{id}-{locale}.mp3'
        subprocess.run(['ffmpeg','-v','error','-ss',str(start),'-i',str(source),'-t',str(end-start),'-c','copy',str(target)],check=True)
        subprocess.run(['ffmpeg','-v','error','-i',str(target),'-f','null','-'],check=True,capture_output=True)
        content=target.read_bytes();key=f'{id}-{locale}'
        receipts[key]={'jobId':row['jobId'],'sourceSha256':r['sha256'],'sourceStartSeconds':start,'sourceEndSeconds':end,'boundaryCheck':'explicit paragraph pause >=2 seconds','durationSeconds':duration(target),'finalSpeed':1.1,'speedApplied':True,'playbackRate':1,'sha256':hashlib.sha256(content).hexdigest(),'bytes':len(content),'src':f'audio/lessons/{key}.mp3'}
        print(key,round(receipts[key]['durationSeconds'],2),'seconds, boundary/checksum/decode verified')
receipt_path.write_text(json.dumps(receipts,indent=2)+'\n')
(root/'dist/kids-recordings.js').write_text('export const lessonRecordings='+json.dumps({key:{k:v[k] for k in ['src','durationSeconds','playbackRate','finalSpeed']} for key,v in receipts.items()},separators=(',',':'))+';\n')
