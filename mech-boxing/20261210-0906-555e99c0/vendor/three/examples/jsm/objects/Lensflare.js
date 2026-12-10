var Y=Object.defineProperty;var V=(o,i)=>Y(o,"name",{value:i,configurable:!0});import{AdditiveBlending as k,Box2 as q,BufferGeometry as J,Color as _,FramebufferTexture as G,InterleavedBuffer as K,InterleavedBufferAttribute as E,Mesh as D,MeshBasicMaterial as Q,RawShaderMaterial as S,UnsignedByteType as L,Vector2 as B,Vector3 as z,Vector4 as Z}from"three";class d extends D{static{V(this,"Lensflare")}constructor(){super(d.Geometry,new Q({opacity:0,transparent:!0})),this.isLensflare=!0,this.type="Lensflare",this.frustumCulled=!1,this.renderOrder=1/0;const i=new z,n=new z,s=new G(16,16),r=new G(16,16);let U=L;const l=d.Geometry,h=new S({uniforms:{scale:{value:null},screenPosition:{value:null}},vertexShader:`

				precision highp float;

				uniform vec3 screenPosition;
				uniform vec2 scale;

				attribute vec3 position;

				void main() {

					gl_Position = vec4( position.xy * scale + screenPosition.xy, screenPosition.z, 1.0 );

				}`,fragmentShader:`

				precision highp float;

				void main() {

					gl_FragColor = vec4( 1.0, 0.0, 1.0, 1.0 );

				}`,depthTest:!0,depthWrite:!1,transparent:!1}),x=new S({uniforms:{map:{value:s},scale:{value:null},screenPosition:{value:null}},vertexShader:`

				precision highp float;

				uniform vec3 screenPosition;
				uniform vec2 scale;

				attribute vec3 position;
				attribute vec2 uv;

				varying vec2 vUV;

				void main() {

					vUV = uv;

					gl_Position = vec4( position.xy * scale + screenPosition.xy, screenPosition.z, 1.0 );

				}`,fragmentShader:`

				precision highp float;

				uniform sampler2D map;

				varying vec2 vUV;

				void main() {

					gl_FragColor = texture2D( map, vUV );

				}`,depthTest:!1,depthWrite:!1,transparent:!1}),A=new D(l,h),a=[],g=T.Shader,c=new S({name:g.name,uniforms:{map:{value:null},occlusionMap:{value:r},color:{value:new _(16777215)},scale:{value:new B},screenPosition:{value:new z}},vertexShader:g.vertexShader,fragmentShader:g.fragmentShader,blending:k,transparent:!0,depthWrite:!1}),R=new D(l,c);this.addElement=function(t){a.push(t)};const w=new B,u=new B,b=new q,e=new Z;this.onBeforeRender=function(t,F,v){t.getCurrentViewport(e);const C=t.getRenderTarget(),P=C!==null?C.texture.type:L;U!==P&&(s.dispose(),r.dispose(),s.type=r.type=P,U=P);const j=e.w/e.z,W=e.z/2,I=e.w/2;let p=16/e.w;if(w.set(p*j,p),b.min.set(e.x,e.y),b.max.set(e.x+(e.z-16),e.y+(e.w-16)),n.setFromMatrixPosition(this.matrixWorld),n.applyMatrix4(v.matrixWorldInverse),!(n.z>0)&&(i.copy(n).applyMatrix4(v.projectionMatrix),u.x=e.x+i.x*W+W-8,u.y=e.y+i.y*I+I-8,b.containsPoint(u))){t.copyFramebufferToTexture(s,u);let f=h.uniforms;f.scale.value=w,f.screenPosition.value=i,t.renderBufferDirect(v,null,l,h,A,null),t.copyFramebufferToTexture(r,u),f=x.uniforms,f.scale.value=w,f.screenPosition.value=i,t.renderBufferDirect(v,null,l,x,A,null);const H=-i.x*2,N=-i.y*2;for(let M=0,O=a.length;M<O;M++){const m=a[M],y=c.uniforms;y.color.value.copy(m.color),y.map.value=m.texture,y.screenPosition.value.x=i.x+H*m.distance,y.screenPosition.value.y=i.y+N*m.distance,p=m.size/e.w;const X=e.w/e.z;y.scale.value.set(p*X,p),c.uniformsNeedUpdate=!0,t.renderBufferDirect(v,null,l,c,R,null)}}},this.dispose=function(){h.dispose(),x.dispose(),c.dispose(),s.dispose(),r.dispose();for(let t=0,F=a.length;t<F;t++)a[t].texture.dispose()}}}class T{static{V(this,"LensflareElement")}constructor(i,n=1,s=0,r=new _(16777215)){this.texture=i,this.size=n,this.distance=s,this.color=r}}T.Shader={name:"LensflareElementShader",uniforms:{map:{value:null},occlusionMap:{value:null},color:{value:null},scale:{value:null},screenPosition:{value:null}},vertexShader:`

		precision highp float;

		uniform vec3 screenPosition;
		uniform vec2 scale;

		uniform sampler2D occlusionMap;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUV;
		varying float vVisibility;

		void main() {

			vUV = uv;

			vec2 pos = position.xy;

			vec4 visibility = texture2D( occlusionMap, vec2( 0.1, 0.1 ) );
			visibility += texture2D( occlusionMap, vec2( 0.5, 0.1 ) );
			visibility += texture2D( occlusionMap, vec2( 0.9, 0.1 ) );
			visibility += texture2D( occlusionMap, vec2( 0.9, 0.5 ) );
			visibility += texture2D( occlusionMap, vec2( 0.9, 0.9 ) );
			visibility += texture2D( occlusionMap, vec2( 0.5, 0.9 ) );
			visibility += texture2D( occlusionMap, vec2( 0.1, 0.9 ) );
			visibility += texture2D( occlusionMap, vec2( 0.1, 0.5 ) );
			visibility += texture2D( occlusionMap, vec2( 0.5, 0.5 ) );

			vVisibility =        visibility.r / 9.0;
			vVisibility *= 1.0 - visibility.g / 9.0;
			vVisibility *=       visibility.b / 9.0;

			gl_Position = vec4( ( pos * scale + screenPosition.xy ).xy, screenPosition.z, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D map;
		uniform vec3 color;

		varying vec2 vUV;
		varying float vVisibility;

		void main() {

			vec4 texture = texture2D( map, vUV );
			texture.a *= vVisibility;
			gl_FragColor = texture;
			gl_FragColor.rgb *= color;

		}`},d.Geometry=(function(){const o=new J,i=new Float32Array([-1,-1,0,0,0,1,-1,0,1,0,1,1,0,1,1,-1,1,0,0,1]),n=new K(i,5);return o.setIndex([0,1,2,0,2,3]),o.setAttribute("position",new E(n,3,0,!1)),o.setAttribute("uv",new E(n,2,3,!1)),o})();export{d as Lensflare,T as LensflareElement};
