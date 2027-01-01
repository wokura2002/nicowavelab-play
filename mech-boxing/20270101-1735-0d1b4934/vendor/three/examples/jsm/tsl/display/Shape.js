import{Fn as m,float as o,length as i,smoothstep as l,uv as p}from"three/tsl";export const circle=m(([t=o(1),n=o(.5),r=p()])=>{const e=r.sub(.5),s=i(e).mul(2),u=t,c=t.sub(n.mul(t));return l(u,c,s)});
