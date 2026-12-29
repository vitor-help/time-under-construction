  cancelSource(key){let id=this[key];this[key]=0;if(id)GLib.source_remove(id);}
  armSource(key,priority,delay,callback){if(this.dead||this[key])return;this[key]=GLib.timeout_add(priority,delay,()=>{this[key]=0;if(!this.dead)callback();return GLib.SOURCE_REMOVE;});}
  applySettings(){
   this.syncSettings();this.lastWeather=-1e9;this.lastWeatherWall=0;this.area.queue_repaint();this.notify('Configurações aplicadas');
   global.log('Time Under Construction '+this.version+' applied: '+JSON.stringify({language:this.language,unit:this.unit,clockFormat:this.clockFormat,width:this.width,country:this.country,city:this.city,fps:this.fps,sound:this.sound}));
   // Settings UI may flush changes shortly after sending the callback.
   this.cancelSource("applyTimer");
   this.armSource("applyTimer",GLib.PRIORITY_DEFAULT,400,()=>{if(!this.dead){this.syncSettings();this.lastWeather=-1e9;this.lastWeatherWall=0;this.area.queue_repaint();}return GLib.SOURCE_REMOVE;});
  }
