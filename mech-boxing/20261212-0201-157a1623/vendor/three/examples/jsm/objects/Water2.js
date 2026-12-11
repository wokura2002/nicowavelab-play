var P=Object.defineProperty;var m=(S,a)=>P(S,"name",{value:a,configurable:!0});import{Timer as z,Color as _,Matrix4 as B,Mesh as L,RepeatWrapping as W,ShaderMaterial as O,TextureLoader as H,UniformsLib as A,UniformsUtils as j,Vector2 as q,Vector4 as V}from"three";import{Reflector as C}from"../objects/Reflector.js";import{Refractor as R}from"../objects/Refractor.js";class v extends L{static{m(this,"Water")}constructor(a,e={}){super(a),this.isWater=!0,this.type="Water";const o=this,D=e.color!==void 0?new _(e.color):new _(16777215),x=e.textureWidth!==void 0?e.textureWidth:512,h=e.textureHeight!==void 0?e.textureHeight:512,g=e.clipBias!==void 0?e.clipBias:0,F=e.flowDirection!==void 0?e.flowDirection:new q(1,0),U=e.flowSpeed!==void 0?e.flowSpeed:.03,E=e.reflectivity!==void 0?e.reflectivity:.02,T=e.scale!==void 0?e.scale:1,i=e.shader!==void 0?e.shader:v.WaterShader,w=new H,y=e.flowMap||void 0,d=e.normalMap0||w.load("textures/water/Water_1_M_Normal.jpg"),s=e.normalMap1||w.load("textures/water/Water_2_M_Normal.jpg"),n=.15,f=n*.5,l=new B,M=new z;if(C===void 0){console.error("THREE.Water: Required component Reflector not found.");return}if(R===void 0){console.error("THREE.Water: Required component Refractor not found.");return}const c=new C(a,{textureWidth:x,textureHeight:h,clipBias:g}),u=new R(a,{textureWidth:x,textureHeight:h,clipBias:g});c.matrixAutoUpdate=!1,u.matrixAutoUpdate=!1,this.material=new O({name:i.name,uniforms:j.merge([A.fog,i.uniforms]),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,transparent:!0,fog:!0}),y!==void 0?(this.material.defines.USE_FLOWMAP="",this.material.uniforms.tFlowMap={type:"t",value:y}):this.material.uniforms.flowDirection={type:"v2",value:F},d.wrapS=d.wrapT=W,s.wrapS=s.wrapT=W,this.material.uniforms.tReflectionMap.value=c.getRenderTarget().texture,this.material.uniforms.tRefractionMap.value=u.getRenderTarget().texture,this.material.uniforms.tNormalMap0.value=d,this.material.uniforms.tNormalMap1.value=s,this.material.uniforms.color.value=D,this.material.uniforms.reflectivity.value=E,this.material.uniforms.textureMatrix.value=l,this.material.uniforms.config.value.x=0,this.material.uniforms.config.value.y=f,this.material.uniforms.config.value.z=f,this.material.uniforms.config.value.w=T;function b(r){l.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),l.multiply(r.projectionMatrix),l.multiply(r.matrixWorldInverse),l.multiply(o.matrixWorld)}m(b,"updateTextureMatrix");function N(){const r=M.getDelta(),t=o.material.uniforms.config;t.value.x+=U*r,t.value.y=t.value.x+f,t.value.x>=n?(t.value.x=0,t.value.y=f):t.value.y>=n&&(t.value.y=t.value.y-n)}m(N,"updateFlow"),this.onBeforeRender=function(r,t,p){M.update(),b(p),N(),o.visible=!1,c.matrixWorld.copy(o.matrixWorld),u.matrixWorld.copy(o.matrixWorld),c.onBeforeRender(r,t,p),u.onBeforeRender(r,t,p),o.visible=!0}}}v.WaterShader={name:"WaterShader",uniforms:{color:{type:"c",value:null},reflectivity:{type:"f",value:0},tReflectionMap:{type:"t",value:null},tRefractionMap:{type:"t",value:null},tNormalMap0:{type:"t",value:null},tNormalMap1:{type:"t",value:null},textureMatrix:{type:"m4",value:null},config:{type:"v4",value:new V}},vertexShader:`

		#include <common>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>

		uniform mat4 textureMatrix;

		varying vec4 vCoord;
		varying vec2 vUv;
		varying vec3 vToEye;

		void main() {

			vUv = uv;
			vCoord = textureMatrix * vec4( position, 1.0 );

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vToEye = cameraPosition - worldPosition.xyz;

			vec4 mvPosition =  viewMatrix * worldPosition; // used in fog_vertex
			gl_Position = projectionMatrix * mvPosition;

			#include <logdepthbuf_vertex>
			#include <fog_vertex>

		}`,fragmentShader:`

		#include <common>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>

		uniform sampler2D tReflectionMap;
		uniform sampler2D tRefractionMap;
		uniform sampler2D tNormalMap0;
		uniform sampler2D tNormalMap1;

		#ifdef USE_FLOWMAP
			uniform sampler2D tFlowMap;
		#else
			uniform vec2 flowDirection;
		#endif

		uniform vec3 color;
		uniform float reflectivity;
		uniform vec4 config;

		varying vec4 vCoord;
		varying vec2 vUv;
		varying vec3 vToEye;

		void main() {

			#include <logdepthbuf_fragment>

			float flowMapOffset0 = config.x;
			float flowMapOffset1 = config.y;
			float halfCycle = config.z;
			float scale = config.w;

			vec3 toEye = normalize( vToEye );

			// determine flow direction
			vec2 flow;
			#ifdef USE_FLOWMAP
				flow = texture2D( tFlowMap, vUv ).rg * 2.0 - 1.0;
			#else
				flow = flowDirection;
			#endif
			flow.x *= - 1.0;

			// sample normal maps (distort uvs with flowdata)
			vec4 normalColor0 = texture2D( tNormalMap0, ( vUv * scale ) + flow * flowMapOffset0 );
			vec4 normalColor1 = texture2D( tNormalMap1, ( vUv * scale ) + flow * flowMapOffset1 );

			// linear interpolate to get the final normal color
			float flowLerp = abs( halfCycle - flowMapOffset0 ) / halfCycle;
			vec4 normalColor = mix( normalColor0, normalColor1, flowLerp );

			// calculate normal vector
			vec3 normal = normalize( vec3( normalColor.r * 2.0 - 1.0, normalColor.b,  normalColor.g * 2.0 - 1.0 ) );

			// calculate the fresnel term to blend reflection and refraction maps
			float theta = max( dot( toEye, normal ), 0.0 );
			float reflectance = reflectivity + ( 1.0 - reflectivity ) * pow( ( 1.0 - theta ), 5.0 );

			// calculate final uv coords
			vec3 coord = vCoord.xyz / vCoord.w;
			vec2 uv = coord.xy + coord.z * normal.xz * 0.05;

			vec4 reflectColor = texture2D( tReflectionMap, vec2( 1.0 - uv.x, uv.y ) );
			vec4 refractColor = texture2D( tRefractionMap, uv );

			// multiply water color with the mix of both textures
			gl_FragColor = vec4( color, 1.0 ) * mix( refractColor, reflectColor, reflectance );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>

		}`};export{v as Water};
