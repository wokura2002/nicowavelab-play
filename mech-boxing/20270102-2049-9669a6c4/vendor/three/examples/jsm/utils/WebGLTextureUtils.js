var u=Object.defineProperty;var f=(e,t)=>u(e,"name",{value:t,configurable:!0});import{PlaneGeometry as p,ShaderMaterial as w,Uniform as h,Mesh as S,PerspectiveCamera as T,Scene as C,WebGLRenderer as _,CanvasTexture as F,SRGBColorSpace as U}from"three";let l,m,i,r;export function decompress(e,t=1/0,n=null){m||(m=new p(2,2,1,1)),i||(i=new w({uniforms:{blitTexture:new h(e)},vertexShader:`
			varying vec2 vUv;
			void main(){
				vUv = uv;
				gl_Position = vec4(position.xy * 1.0,0.,.999999);
			}`,fragmentShader:`
			uniform sampler2D blitTexture; 
			varying vec2 vUv;

			void main(){ 
				gl_FragColor = vec4(vUv.xy, 0, 1);
				
				#ifdef IS_SRGB
				gl_FragColor = sRGBTransferOETF( texture2D( blitTexture, vUv) );
				#else
				gl_FragColor = texture2D( blitTexture, vUv);
				#endif
			}`})),i.uniforms.blitTexture.value=e,i.defines.IS_SRGB=e.colorSpace==U,i.needsUpdate=!0,r||(r=new S(m,i),r.frustumCulled=!1);const d=new T,v=new C;v.add(r),n===null&&(n=l=new _({antialias:!1}));const s=Math.min(e.image.width,t),c=Math.min(e.image.height,t);n.setSize(s,c),n.clear(),n.render(v,d);const o=document.createElement("canvas"),g=o.getContext("2d");o.width=s,o.height=c,g.drawImage(n.domElement,0,0,s,c);const a=new F(o);return a.minFilter=e.minFilter,a.magFilter=e.magFilter,a.wrapS=e.wrapS,a.wrapT=e.wrapT,a.colorSpace=e.colorSpace,a.name=e.name,l&&(l.forceContextLoss(),l.dispose(),l=null),a}f(decompress,"decompress");
