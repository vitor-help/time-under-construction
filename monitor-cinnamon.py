#!/usr/bin/env python3
"""External, read-only Cinnamon process sampler. No root or desklet changes."""
import argparse,csv,os,time,datetime
from pathlib import Path
p=argparse.ArgumentParser(description=__doc__);p.add_argument('--hours',type=float,default=72);p.add_argument('--interval',type=float,default=30);p.add_argument('--output',default='cinnamon-monitor.csv');a=p.parse_args()
if a.hours<=0 or a.interval<5:p.error('hours > 0; interval >= 5 seconds')
def sample():
 for path in Path('/proc').iterdir():
  if not path.name.isdigit():continue
  try:
   if path.stat().st_uid!=os.getuid() or (path/'comm').read_text().strip()!='cinnamon':continue
   fields=dict(line.split(':',1) for line in (path/'status').read_text().splitlines() if ':' in line)
   stat=(path/'stat').read_text().rsplit(')',1)[1].split()
   yield (path.name,stat[19],int(stat[11])+int(stat[12]),int(fields['VmRSS'].split()[0]),int(fields.get('VmSwap','0').split()[0]),fields['Threads'].strip())
  except (OSError,ValueError,KeyError,IndexError):continue
end=time.monotonic()+a.hours*3600;prev={};hz=os.sysconf('SC_CLK_TCK')
with open(a.output,'x',newline='') as f:
 w=csv.writer(f);w.writerow(['timestamp','pid','start_ticks','cpu_percent_one_core','rss_kib','swap_kib','threads','status']);f.flush()
 try:
  while time.monotonic()<end:
   now=time.monotonic();stamp=datetime.datetime.now().astimezone().isoformat();rows=list(sample());current={}
   for pid,start,ticks,rss,swap,threads in rows:
    key=(pid,start);old=prev.get(key);cpu=round((ticks-old[0])/hz/(now-old[1])*100,2) if old and now>old[1] else '';current[key]=(ticks,now);w.writerow([stamp,pid,start,cpu,rss,swap,threads,'running'])
   if not rows:w.writerow([stamp,'','','','','','','not_found'])
   prev=current;f.flush();time.sleep(min(a.interval,max(0,end-time.monotonic())))
 except KeyboardInterrupt:pass
print('Saved:',a.output)
