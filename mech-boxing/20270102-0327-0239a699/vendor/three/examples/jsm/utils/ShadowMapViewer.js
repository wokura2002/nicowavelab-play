var C=Object.defineProperty;var d=(p,n)=>C(p,"name",{value:n,configurable:!0});import{DoubleSide as D,CanvasTexture as M,Mesh as m,MeshBasicMaterial as S,OrthographicCamera as z,PlaneGeometry as v,Scene as E,ShaderMaterial as W}from"three";class H{static{d(this,"ShadowMapViewer")}constructor(n){const s=this,u=n.name!==void 0&&n.name!=="";let f;const e={x:10,y:10,width:256,height:256},o=new z(window.innerWidth/-2,window.innerWidth/2,window.innerHeight/2,window.innerHeight/-2,1,10);o.position.set(0,0,2);const r=new E,g=new W({uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`
				varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`
				uniform float opacity;
				uniform sampler2D tDiffuse;
				varying vec2 vUv;
				void main() {
					float depth = texture2D( tDiffuse, vUv ).r;
					#ifdef USE_REVERSED_DEPTH_BUFFER
						gl_FragColor = vec4( vec3( depth ), opacity );
					#else
						gl_FragColor = vec4( vec3( 1.0 - depth ), opacity );
					#endif
				}`}),x=new v(e.width,e.height),a=new m(x,g);r.add(a);let i,l;if(u){i=document.createElement("canvas");const t=i.getContext("2d");t.font="Bold 20px Arial";const h=t.measureText(n.name).width;i.width=h,i.height=25,t.font="Bold 20px Arial",t.fillStyle="rgba( 255, 0, 0, 1 )",t.fillText(n.name,0,20);const c=new M(i),w=new S({map:c,side:D,transparent:!0}),b=new v(i.width,i.height);l=new m(b,w),r.add(l)}function y(){s.position.set(s.position.x,s.position.y)}d(y,"resetPosition"),this.enabled=!0,this.size={width:e.width,height:e.height,set:d(function(t,h){this.width=t,this.height=h,a.scale.set(this.width/e.width,this.height/e.height,1),y()},"set")},this.position={x:e.x,y:e.y,set:d(function(t,h){this.x=t,this.y=h;const c=s.size.width,w=s.size.height;a.position.set(-window.innerWidth/2+c/2+this.x,window.innerHeight/2-w/2-this.y,0),u&&l.position.set(a.position.x,a.position.y-s.size.height/2+i.height/2,0)},"set")},this.render=function(t){this.enabled&&(g.uniforms.tDiffuse.value=n.shadow.map.texture,f=t.autoClear,t.autoClear=!1,t.clearDepth(),t.render(r,o),t.autoClear=f)},this.updateForWindowResize=function(){this.enabled&&(o.left=window.innerWidth/-2,o.right=window.innerWidth/2,o.top=window.innerHeight/2,o.bottom=window.innerHeight/-2,o.updateProjectionMatrix(),this.update())},this.update=function(){this.position.set(this.position.x,this.position.y),this.size.set(this.size.width,this.size.height)},this.update()}}export{H as ShadowMapViewer};
