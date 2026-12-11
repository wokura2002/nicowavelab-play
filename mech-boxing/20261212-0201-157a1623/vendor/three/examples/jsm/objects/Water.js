var J=Object.defineProperty;var P=(M,y)=>J(M,"name",{value:y,configurable:!0});import{Color as h,FrontSide as K,HalfFloatType as O,Matrix4 as S,Mesh as Q,PerspectiveCamera as Y,Plane as Z,ShaderMaterial as $,UniformsLib as W,UniformsUtils as z,Vector3 as a,Vector4 as F,WebGLRenderTarget as ee}from"three";class re extends Q{static{P(this,"Water")}constructor(y,e={}){super(y),this.isWater=!0;const s=this,N=e.textureWidth!==void 0?e.textureWidth:512,L=e.textureHeight!==void 0?e.textureHeight:512,T=e.clipBias!==void 0?e.clipBias:0,R=e.alpha!==void 0?e.alpha:1,U=e.time!==void 0?e.time:0,j=e.waterNormals!==void 0?e.waterNormals:null,k=e.sunDirection!==void 0?e.sunDirection:new a(.70707,.70707,0),V=new h(e.sunColor!==void 0?e.sunColor:16777215),A=new h(e.waterColor!==void 0?e.waterColor:8355711),_=e.eye!==void 0?e.eye:new a(0,0,0),B=e.distortionScale!==void 0?e.distortionScale:20,E=e.side!==void 0?e.side:K,H=e.fog!==void 0?e.fog:!1,u=new Z,l=new a,c=new a,C=new a,d=new S,x=new a(0,0,-1),n=new F,f=new a,p=new a,v=new F,g=new S,t=new Y,D=new ee(N,L,{type:O}),w={name:"MirrorShader",uniforms:z.merge([W.fog,W.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new S},sunColor:{value:new h(8355711)},sunDirection:{value:new a(.70707,.70707,0)},eye:{value:new a},waterColor:{value:new h(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.02;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), reflectionSample + specularLight, reflectance );
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},o=new $({name:w.name,uniforms:z.clone(w.uniforms),vertexShader:w.vertexShader,fragmentShader:w.fragmentShader,lights:!0,side:E,fog:H});o.uniforms.mirrorSampler.value=D.texture,o.uniforms.textureMatrix.value=g,o.uniforms.alpha.value=R,o.uniforms.time.value=U,o.uniforms.normalSampler.value=j,o.uniforms.sunColor.value=V,o.uniforms.waterColor.value=A,o.uniforms.sunDirection.value=k,o.uniforms.distortionScale.value=B,o.uniforms.eye.value=_,s.material=o,s.onBeforeRender=function(r,I,m){if(c.setFromMatrixPosition(s.matrixWorld),C.setFromMatrixPosition(m.matrixWorld),d.extractRotation(s.matrixWorld),l.set(0,0,1),l.applyMatrix4(d),f.subVectors(c,C),f.dot(l)>0)return;f.reflect(l).negate(),f.add(c),d.extractRotation(m.matrixWorld),x.set(0,0,-1),x.applyMatrix4(d),x.add(C),p.subVectors(c,x),p.reflect(l).negate(),p.add(c),t.position.copy(f),t.up.set(0,1,0),t.up.applyMatrix4(d),t.up.reflect(l),t.lookAt(p),t.far=m.far,t.updateMatrixWorld(),t.projectionMatrix.copy(m.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(t.projectionMatrix),g.multiply(t.matrixWorldInverse),u.setFromNormalAndCoplanarPoint(l,c),u.applyMatrix4(t.matrixWorldInverse),n.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const i=t.projectionMatrix;v.x=(Math.sign(n.x)+i.elements[8])/i.elements[0],v.y=(Math.sign(n.y)+i.elements[9])/i.elements[5],v.z=-1,v.w=(1+i.elements[10])/i.elements[14],n.multiplyScalar(2/n.dot(v)),i.elements[2]=n.x,i.elements[6]=n.y,i.elements[10]=n.z+1-T,i.elements[14]=n.w,_.setFromMatrixPosition(m.matrixWorld);const q=r.getRenderTarget(),G=r.xr.enabled,X=r.shadowMap.autoUpdate;s.visible=!1,r.xr.enabled=!1,r.shadowMap.autoUpdate=!1,r.setRenderTarget(D),r.state.buffers.depth.setMask(!0),r.autoClear===!1&&r.clear(),r.render(I,t),s.visible=!0,r.xr.enabled=G,r.shadowMap.autoUpdate=X,r.setRenderTarget(q);const b=m.viewport;b!==void 0&&r.state.viewport(b)}}}export{re as Water};
