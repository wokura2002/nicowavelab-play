var V=Object.defineProperty;var c=(M,v)=>V(M,"name",{value:v,configurable:!0});import{Color as h,Matrix4 as w,Mesh as O,PerspectiveCamera as z,Plane as g,Quaternion as A,ShaderMaterial as B,UniformsUtils as H,Vector3 as u,Vector4 as y,WebGLRenderTarget as I,HalfFloatType as _}from"three";class x extends O{static{c(this,"Refractor")}constructor(v,i={}){super(v),this.isRefractor=!0,this.type="Refractor",this.camera=new z;const l=this,W=i.color!==void 0?new h(i.color):new h(8355711),R=i.textureWidth||512,P=i.textureHeight||512,S=i.clipBias||0,d=i.shader||x.RefractorShader,U=i.multisample!==void 0?i.multisample:4,n=this.camera;n.matrixAutoUpdate=!1,n.userData.refractor=!0;const b=new g,m=new w,f=new I(R,P,{samples:U,type:_});this.material=new B({name:d.name!==void 0?d.name:"unspecified",uniforms:H.clone(d.uniforms),vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,transparent:!0}),this.material.uniforms.color.value=W,this.material.uniforms.tDiffuse.value=f.texture,this.material.uniforms.textureMatrix.value=m;const T=(function(){const e=new u,t=new u,r=new w,s=new u,o=new u;return c(function(p){return e.setFromMatrixPosition(l.matrixWorld),t.setFromMatrixPosition(p.matrixWorld),s.subVectors(e,t),r.extractRotation(l.matrixWorld),o.set(0,0,1),o.applyMatrix4(r),s.dot(o)<0},"visible")})(),C=(function(){const e=new u,t=new u,r=new A,s=new u;return c(function(){l.matrixWorld.decompose(t,r,s),e.set(0,0,1).applyQuaternion(r).normalize(),e.negate(),b.setFromNormalAndCoplanarPoint(e,t)},"updateRefractorPlane")})(),D=(function(){const e=new g,t=new y,r=new y;return c(function(o){n.matrixWorld.copy(o.matrixWorld),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.projectionMatrix.copy(o.projectionMatrix),n.far=o.far,e.copy(b),e.applyMatrix4(n.matrixWorldInverse),t.set(e.normal.x,e.normal.y,e.normal.z,e.constant);const a=n.projectionMatrix;r.x=(Math.sign(t.x)+a.elements[8])/a.elements[0],r.y=(Math.sign(t.y)+a.elements[9])/a.elements[5],r.z=-1,r.w=(1+a.elements[10])/a.elements[14],t.multiplyScalar(2/t.dot(r)),a.elements[2]=t.x,a.elements[6]=t.y,a.elements[10]=t.z+1-S,a.elements[14]=t.w},"updateVirtualCamera")})();function F(e){m.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),m.multiply(e.projectionMatrix),m.multiply(e.matrixWorldInverse),m.multiply(l.matrixWorld)}c(F,"updateTextureMatrix");function j(e,t,r){l.visible=!1;const s=e.getRenderTarget(),o=e.xr.enabled,a=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(f),e.autoClear===!1&&e.clear(),e.render(t,n),e.xr.enabled=o,e.shadowMap.autoUpdate=a,e.setRenderTarget(s);const p=r.viewport;p!==void 0&&e.state.viewport(p),l.visible=!0}c(j,"render"),this.onBeforeRender=function(e,t,r){r.userData.refractor!==!0&&T(r)&&(C(),F(r),D(r),j(e,t,r))},this.getRenderTarget=function(){return f},this.dispose=function(){f.dispose(),l.material.dispose()}}}x.RefractorShader={name:"RefractorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`

		uniform mat4 textureMatrix;

		varying vec4 vUv;

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform vec3 color;
		uniform sampler2D tDiffuse;

		varying vec4 vUv;

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};export{x as Refractor};
