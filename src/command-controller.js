export class CommandController {
 constructor(onChange){this.onChange=onChange;this.active=null;this.candidate=null;this.since=0;this.last=0;this.enabled=true;}
 stop(){if(this.active!==null){const old=this.active;this.active=null;this.onChange(old,false);}this.candidate=null;}
 update(code,now){this.last=now;if(!this.enabled){this.stop();return;}if(code!==this.candidate){this.candidate=code;this.since=now;}if(this.active!==null&&code!==this.active){if(code!==null||now-this.since>=200){const old=this.active;this.active=null;this.onChange(old,false);}}if(code!==null&&this.active!==code&&now-this.since>=250){this.active=code;this.onChange(code,true);}}
}
