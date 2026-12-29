  startMusic(style){this.stopMusic();if(this.music!==false)this.musicProc=this.play('music_'+style)||null;}
  stopMusic(){if(this.musicProc){try{this.musicProc.force_exit();}catch(e){}this.musicProc=null;}}
  play(name,preview=false){let h=new Date().getHours();if((!this.sound&&!preview)||this.volume<=0||(!preview&&this.quiet&&(h>=22||h<8))||this.procs.size>=3)return;// paplay usa escala cúbica: sem a raiz cúbica, 35% viraria um som quase inaudível.
   let level=this.volume/100,file=GLib.build_filenamev([metadata.path,'sounds',name+'.wav']),args=null,exe;
   if((exe=GLib.find_program_in_path('paplay')))args=[exe,'--volume='+Math.round(65536*Math.cbrt(level)),file];
   else if((exe=GLib.find_program_in_path('pw-play')))args=[exe,'--volume='+level.toFixed(2),file];
   else if((exe=GLib.find_program_in_path('aplay')))args=[exe,'-q',file];
   if(!args){if(!this.audioMissingLogged){this.audioMissingLogged=true;global.log('Tempo em Obras: nenhum tocador de áudio; instale pulseaudio-utils.');}if(preview)this.notify('Falha no áudio');return;}
   try{let p=Gio.Subprocess.new(args,Gio.SubprocessFlags.STDOUT_SILENCE);this.procs.add(p);p.wait_async(null,(obj,res)=>{try{obj.wait_finish(res);if(!obj.get_successful()){global.log('Tempo em Obras: o tocador de áudio falhou.');if(!this.dead&&preview)this.notify('Falha no áudio');}}catch(e){global.logError(e);}this.procs.delete(obj);if(this.musicProc===obj)this.musicProc=null;});return p;}catch(e){global.logError(e);}}
