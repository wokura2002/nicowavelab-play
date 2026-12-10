var k=Object.defineProperty;var U=(F,y)=>k(F,"name",{value:y,configurable:!0});import{Color as S,Matrix4 as _,Mesh as B,Plane as H,ShaderMaterial as I,UniformsUtils as q,Vector3 as f,Vector4 as P,WebGLRenderTarget as E,HalfFloatType as G}from"three";class w extends B{static{U(this,"Reflector")}constructor(y,o={}){super(y),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const s=this,j=o.color!==void 0?new S(o.color):new S(8355711),O=o.textureWidth||512,T=o.textureHeight||512,W=o.clipBias||0,m=o.shader||w.ReflectorShader,A=o.multisample!==void 0?o.multisample:4,c=new H,i=new f,d=new f,R=new f,p=new _,v=new f(0,0,-1),r=new P,x=new f,g=new f,n=new P,h=new _,b=new E(O,T,{samples:A,type:G}),M=new I({name:m.name!==void 0?m.name:"unspecified",uniforms:q.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});M.uniforms.tDiffuse.value=b.texture,M.uniforms.color.value=j,M.uniforms.textureMatrix.value=h,this.material=M,this.onBeforeRender=function(e,u,l){const t=this.getReflectionCamera(l);if(d.setFromMatrixPosition(s.matrixWorld),R.setFromMatrixPosition(l.matrixWorld),p.extractRotation(s.matrixWorld),i.set(0,0,1),i.applyMatrix4(p),x.subVectors(d,R),x.dot(i)>0===!0&&this.forceUpdate===!1)return;x.reflect(i).negate(),x.add(d),p.extractRotation(l.matrixWorld),v.set(0,0,-1),v.applyMatrix4(p),v.add(R),g.subVectors(d,v),g.reflect(i).negate(),g.add(d),t.position.copy(x),t.up.set(0,1,0),t.up.applyMatrix4(p),t.up.reflect(i),t.lookAt(g),t.far=l.far,t.updateMatrixWorld(),t.projectionMatrix.copy(l.projectionMatrix),t.projectionMatrix.elements[8]*=-1,t.projectionMatrix.elements[12]*=-1,h.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),h.multiply(t.projectionMatrix),h.multiply(t.matrixWorldInverse),h.multiply(s.matrixWorld),c.setFromNormalAndCoplanarPoint(i,d),c.applyMatrix4(t.matrixWorldInverse),r.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const a=t.projectionMatrix;t.isOrthographicCamera?(n.x=(Math.sign(r.x)+a.elements[8])/a.elements[0],n.y=(Math.sign(r.y)+a.elements[9])/a.elements[5],n.z=-l.far,n.w=1):(n.x=(Math.sign(r.x)+a.elements[8])/a.elements[0],n.y=(Math.sign(r.y)+a.elements[9])/a.elements[5],n.z=-1,n.w=(1+a.elements[10])/a.elements[14]),r.multiplyScalar(2/r.dot(n)),a.elements[2]=r.x,a.elements[6]=r.y,t.isOrthographicCamera?(a.elements[10]=r.z-W,a.elements[14]=r.w-1):(a.elements[10]=r.z+1-W,a.elements[14]=r.w),s.visible=!1;const D=e.getRenderTarget(),z=e.xr.enabled,V=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(b),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(u,t),e.xr.enabled=z,e.shadowMap.autoUpdate=V,e.setRenderTarget(D);const C=l.viewport;C!==void 0&&e.state.viewport(C),s.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),s.material.dispose()},this.getReflectionCamera=function(e){let u=this._reflectionCameras.get(e);return u===void 0&&(u=e.clone(),this._reflectionCameras.set(e,u)),u}}}w.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};export{w as Reflector};
