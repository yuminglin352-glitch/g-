#!/usr/bin/python3
"""Local-only static game server lifecycle. No external packages."""
import hashlib,json,os,signal,socket,subprocess,sys,time,urllib.request
from pathlib import Path
ROOT=Path(__file__).resolve().parent
RUN=ROOT/"run"
STATE=RUN/"server.json"
URL="http://127.0.0.1:8775/"
CMD=["/usr/bin/python3","-m","http.server","8775","--bind","127.0.0.1","--directory",str(ROOT/"web")]
def proc_stat(pid,fmt):
 r=subprocess.run(["/bin/ps","-p",str(pid),"-o",fmt],capture_output=True,text=True)
 return r.stdout.strip() if r.returncode==0 else ""
def load():
 try:return json.loads(STATE.read_text())
 except (OSError,ValueError):return {}
def own(s):
 if not isinstance(s.get("pid"),int) or not s.get("start"):return False
 cmd=proc_stat(s["pid"],"command=")
 return "-m http.server 8775 --bind 127.0.0.1 --directory "+str(ROOT/"web") in cmd and proc_stat(s["pid"],"lstart=")==s["start"]
def verify():
 try:
  op=urllib.request.build_opener(urllib.request.ProxyHandler({}))
  with op.open(URL,timeout=2) as r:return r.status==200 and hashlib.sha256(r.read()).digest()==hashlib.sha256((ROOT/"web/index.html").read_bytes()).digest()
 except Exception:return False
def start():
 s=load()
 if own(s):
  if not verify():raise SystemExit("已有本项目进程，但网页健康检查失败；未自动停止。")
  print("已运行 "+URL);return
 with socket.socket() as sock:
  try:sock.bind(("127.0.0.1",8775))
  except OSError:raise SystemExit("8775端口已占用，未启动、未停止任何进程。")
 with (RUN/"server.log").open("ab") as log:
  p=subprocess.Popen(CMD,cwd=ROOT,stdin=subprocess.DEVNULL,stdout=log,stderr=log,start_new_session=True)
 s={"pid":p.pid,"start":proc_stat(p.pid,"lstart=")}
 for n in range(30):
  if p.poll() is not None:raise SystemExit("本项目服务启动失败，请看 run/server.log。")
  if verify():
   s["start"]=proc_stat(p.pid,"lstart=")
   STATE.write_text(json.dumps(s))
   print(f"已启动 PID={p.pid} {URL}，HTML SHA256匹配"); return
  time.sleep(.2)
 if p.poll() is None:p.terminate()
 raise SystemExit("本项目服务健康检查失败，已停止刚创建的进程。")
def stop():
 s=load()
 if not own(s):print("没有已验证的本项目进程；未停止任何进程。");return
 os.kill(s["pid"],signal.SIGTERM)
 for n in range(20):
  if not own(s):break
  time.sleep(.1)
 if own(s):raise SystemExit("本项目停止超时；未强制杀进程。")
 STATE.unlink(missing_ok=True)
 print("本项目已停止。")
def status():
 s=load();print("运行中 "+URL if own(s) and verify() else "未运行或未通过验证")
if __name__=="__main__":
 action=sys.argv[1] if len(sys.argv)>1 else "status"
 {"start":start,"stop":stop,"status":status}[action]()
