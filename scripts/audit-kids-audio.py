"""Objective signal checks. These do not establish pronunciation or teaching quality."""
import json,pathlib,subprocess,re
root=pathlib.Path(__file__).resolve().parents[1]
receipts=json.loads((root/'docs/narration-receipts.json').read_text());report=[]
for key,row in receipts.items():
    file=root/'dist'/row['src']
    result=subprocess.run(['ffmpeg','-hide_banner','-i',str(file),'-af','volumedetect,silencedetect=noise=-42dB:d=1.2','-f','null','-'],capture_output=True,text=True,check=True)
    mean=re.search(r'mean_volume: (-?[0-9.]+) dB',result.stderr);peak=re.search(r'max_volume: (-?[0-9.]+) dB',result.stderr)
    if not mean or float(mean.group(1))<-36:raise ValueError(key+': missing or extremely quiet speech')
    gaps=[float(n) for n in re.findall(r'silence_duration: ([0-9.]+)',result.stderr)]
    if max(gaps,default=0)>4:raise ValueError(key+': long silence needs review')
    report.append({'key':key,'meanDb':float(mean.group(1)),'peakDb':float(peak.group(1)),'longestDetectedPause':max(gaps,default=0)})
folder=root/'artifacts/review';folder.mkdir(parents=True,exist_ok=True)
(folder/'audio-signal.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'recordings':len(report),'meanDbRange':[min(x['meanDb'] for x in report),max(x['meanDb'] for x in report)],'longestPauseSeconds':max(x['longestDetectedPause'] for x in report),'humanListeningReviewed':False}))
