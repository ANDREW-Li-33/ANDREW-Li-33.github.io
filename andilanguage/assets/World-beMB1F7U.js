import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,K as l,L as u,M as d,N as f,O as p,P as m,R as h,S as g,T as _,U as v,V as y,W as b,Y as x,_ as S,a as C,b as w,c as T,d as E,f as D,g as O,h as k,i as A,j,k as ee,l as M,m as te,n as ne,o as N,p as re,q as ie,r as ae,s as oe,t as se,u as ce,v as le,w as ue,x as de,y as fe,z as pe}from"./index-BZvndUBf.js";import{$ as me,$n as P,A as F,An as he,Bn as I,C as L,D as ge,Dn as _e,E as ve,En as ye,F as be,Fn as xe,G as Se,Gn as R,H as z,Hn as Ce,I as we,In as Te,J as Ee,Jn as B,Kn as De,L as Oe,Ln as ke,M as V,N as Ae,Nn as je,O as H,On as U,Ot as Me,P as Ne,Q as Pe,Qn as Fe,R as Ie,Rn as Le,S as Re,St as ze,T as Be,Tn as W,U as Ve,Un as G,V as He,Vn as Ue,Wn as We,X as Ge,Xn as Ke,Y as qe,Yn as Je,Z as Ye,Zn as Xe,_ as K,_t as Ze,an as Qe,at as $e,b as et,bn as tt,bt as nt,cn as rt,ct as it,d as at,dn as ot,dt as st,er as ct,et as lt,f as ut,fn as dt,ft,g as pt,h as mt,ht,i as gt,it as _t,j as vt,jn as yt,k as bt,kn as xt,kt as St,l as Ct,lt as wt,mt as Tt,nr as Et,nt as Dt,o as Ot,on as kt,ot as At,pn as jt,pt as Mt,qn as Nt,r as Pt,rt as q,s as Ft,sn as It,st as Lt,t as Rt,tr as J,tt as zt,u as Y,un as Bt,ut as Vt,v as Ht,vn as Ut,vt as Wt,w as Gt,wt as Kt,x as qt,xn as Jt,xt as Yt,y as Xt,yn as Zt,yt as Qt,z as $t,zn as en}from"./builder-tcFG13Uk.js";import{a as tn,c as nn,i as rn,l as an,o as on,r as sn,s as cn,t as ln,u as un}from"./scenes-BiFzRH5e.js";var X=x(ie(),1);function dn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new en(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new en(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},pn={basic:{uniforms:P([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:P([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:P([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:P([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:P([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new K(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:P([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:P([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:P([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:P([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:P([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:P([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:P([Q.common,Q.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:P([Q.lights,Q.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};pn.physical={uniforms:P([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new en(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new en},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new en},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var mn={r:0,b:0,g:0},hn=new _t,gn=new q;gn.set(-1,0,0,0,1,0,0,0,1);function _n(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new $e(new Y(1,1,1),new Jt({name:`BackgroundCubeMaterial`,uniforms:R(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gn),l.material.toneMapped=Ht.getTransfer(i.colorSpace)!==Zt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new $e(new Qt(2,2),new Jt({name:`BackgroundMaterial`,uniforms:R(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(i.colorSpace)!==Zt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(mn,Xe(e)),n.buffers.color.setClear(mn.r,mn.g,mn.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function vn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function yn(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(J(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&J(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&J(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function xn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Wt,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Sn=class extends G{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Re(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Y(5,5,5),i=new Jt({name:`CubemapFromEquirect`,uniforms:R(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new $e(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ye),new et(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Cn=256,wn=3,Tn=20,En=256,Dn=16,On=3,kn=new I,An=new K,jn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new et(1,10,null),this._boxMesh=new $e(new Y(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=kn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(An));let h=new et(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ln(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cn,Je(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Cn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mn(e,!1,!1),n=Math.log2(e)-wn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ln()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pn(),this._integrationMaterial=Fn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Dn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-On)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(En*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=In());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Mn(e,t,n){return new Sn(e,{minFilter:Pe,generateMipmaps:t,type:z,colorSpace:lt,depthBuffer:n})}function Nn(e,t,n){return new Jt({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Pn(){return Nn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${En}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fn(){return Nn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dn}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function In(){return Nn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tn}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ln(){return Nn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rn(){return Nn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Sn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new jn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new jn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Bn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Vn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?xt:U)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Hn(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Un(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Wn(e,t,n){let r=new WeakMap,i=new Ue;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Be(h,p,m,u);g.type=we,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new en(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Gn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Kn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function qn(e,t,n,r,i,a){let o=new G(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ut;u.setAttribute(`position`,new be([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new be([0,2,0,0,2,0],2));let d=new It({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new $e(u,d),p=new ht(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new G(t,n,{type:z,depthBuffer:!1,stencilBuffer:!1}),c=new G(t,n,{type:z,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new bt(t,n),a===!0&&(l.format=H,l.type=je)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ht.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Kn[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Jn=new ye,Yn=new bt(1,1),Xn=new qt(1),Zn=new Be,Qn=new Gt,$n=new Re,er=[],tr=[],nr=new Float32Array(16),rr=new Float32Array(9),ir=new Float32Array(4);function ar(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=er[i];if(a===void 0&&(a=new Float32Array(i),er[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function or(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cr(e,t){let n=tr[t];n===void 0&&(n=new Int32Array(t),tr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function lr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ur(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(or(n,t))return;e.uniform2fv(this.addr,t),sr(n,t)}}function dr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(or(n,t))return;e.uniform3fv(this.addr,t),sr(n,t)}}function fr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(or(n,t))return;e.uniform4fv(this.addr,t),sr(n,t)}}function pr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(or(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sr(n,t)}else{if(or(n,r))return;ir.set(r),e.uniformMatrix2fv(this.addr,!1,ir),sr(n,r)}}function mr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(or(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sr(n,t)}else{if(or(n,r))return;rr.set(r),e.uniformMatrix3fv(this.addr,!1,rr),sr(n,r)}}function hr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(or(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sr(n,t)}else{if(or(n,r))return;nr.set(r),e.uniformMatrix4fv(this.addr,!1,nr),sr(n,r)}}function gr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _r(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(or(n,t))return;e.uniform2iv(this.addr,t),sr(n,t)}}function vr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(or(n,t))return;e.uniform3iv(this.addr,t),sr(n,t)}}function yr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(or(n,t))return;e.uniform4iv(this.addr,t),sr(n,t)}}function br(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(or(n,t))return;e.uniform2uiv(this.addr,t),sr(n,t)}}function Sr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(or(n,t))return;e.uniform3uiv(this.addr,t),sr(n,t)}}function Cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(or(n,t))return;e.uniform4uiv(this.addr,t),sr(n,t)}}function wr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Tr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?wr(Yn):Jn,n.setTexture2D(t||a,i)}function Er(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Qn,i)}function Dr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?wr(Xn):$n,n.setTextureCube(t||a,i)}function Or(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Zn,i)}function kr(e){switch(e){case 5126:return lr;case 35664:return ur;case 35665:return dr;case 35666:return fr;case 35674:return pr;case 35675:return mr;case 35676:return hr;case 5124:case 35670:return gr;case 35667:case 35671:return _r;case 35668:case 35672:return vr;case 35669:case 35673:return yr;case 5125:return br;case 36294:return xr;case 36295:return Sr;case 36296:return Cr;case 35678:case 36198:case 36298:case 36306:case 35682:return Tr;case 35679:case 36299:case 36307:return Er;case 35680:case 36300:case 36308:case 36293:return Dr;case 36289:case 36303:case 36311:case 36292:return Or}}function Ar(e,t){e.uniform1fv(this.addr,t)}function jr(e,t){let n=ar(t,this.size,2);e.uniform2fv(this.addr,n)}function Mr(e,t){let n=ar(t,this.size,3);e.uniform3fv(this.addr,n)}function Nr(e,t){let n=ar(t,this.size,4);e.uniform4fv(this.addr,n)}function Pr(e,t){let n=ar(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Fr(e,t){let n=ar(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ir(e,t){let n=ar(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Lr(e,t){e.uniform1iv(this.addr,t)}function Rr(e,t){e.uniform2iv(this.addr,t)}function zr(e,t){e.uniform3iv(this.addr,t)}function Br(e,t){e.uniform4iv(this.addr,t)}function Vr(e,t){e.uniform1uiv(this.addr,t)}function Hr(e,t){e.uniform2uiv(this.addr,t)}function Ur(e,t){e.uniform3uiv(this.addr,t)}function Wr(e,t){e.uniform4uiv(this.addr,t)}function Gr(e,t,n){let r=this.cache,i=t.length,a=cr(n,i);or(r,a)||(e.uniform1iv(this.addr,a),sr(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?wr(Yn):Jn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Kr(e,t,n){let r=this.cache,i=t.length,a=cr(n,i);or(r,a)||(e.uniform1iv(this.addr,a),sr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Qn,a[e])}function qr(e,t,n){let r=this.cache,i=t.length,a=cr(n,i);or(r,a)||(e.uniform1iv(this.addr,a),sr(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?wr(Xn):$n;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Jr(e,t,n){let r=this.cache,i=t.length,a=cr(n,i);or(r,a)||(e.uniform1iv(this.addr,a),sr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Zn,a[e])}function Yr(e){switch(e){case 5126:return Ar;case 35664:return jr;case 35665:return Mr;case 35666:return Nr;case 35674:return Pr;case 35675:return Fr;case 35676:return Ir;case 5124:case 35670:return Lr;case 35667:case 35671:return Rr;case 35668:case 35672:return zr;case 35669:case 35673:return Br;case 5125:return Vr;case 36294:return Hr;case 36295:return Ur;case 36296:return Wr;case 35678:case 36198:case 36298:case 36306:case 35682:return Gr;case 35679:case 36299:case 36307:return Kr;case 35680:case 36300:case 36308:case 36293:return qr;case 36289:case 36303:case 36311:case 36292:return Jr}}var Xr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kr(t.type)}},Zr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yr(t.type)}},Qr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},$r=/(\w+)(\])?(\[|\.)?/g;function ei(e,t){e.seq.push(t),e.map[t.id]=t}function ti(e,t,n){let r=e.name,i=r.length;for($r.lastIndex=0;;){let a=$r.exec(r),o=$r.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ei(n,l===void 0?new Xr(s,e,t):new Zr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Qr(s),ei(n,e)),n=e}}}var ni=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ti(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ri(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ii=37297,ai=0;function oi(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var si=new q;function ci(e){Ht._getMatrix(si,Ht.workingColorSpace,e);let t=`mat3( ${si.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(e)){case zt:return[t,`LinearTransferOETF`];case Zt:return[t,`sRGBTransferOETF`];default:return J(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function li(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+oi(e.getShaderSource(t),r)}return i}function ui(e,t){let n=ci(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var di={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function fi(e,t){let n=di[t];return n===void 0?(J(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var pi=new I;function mi(){return Ht.getLuminanceCoefficients(pi),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${pi.x.toFixed(4)}, ${pi.y.toFixed(4)}, ${pi.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function hi(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(vi).join(`
`)}function gi(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function _i(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function vi(e){return e!==``}function yi(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xi=/^[ \t]*#include +<([\w\d./]+)>/gm;function Si(e){return e.replace(xi,Ci)}function Ci(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Si(n)}var wi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ti(e){return e.replace(wi,Ei)}function Ei(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Di(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Oi={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ki(e){return Oi[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ai={302:`ENVMAP_MODE_REFRACTION`};function ji(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ai[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Mi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ni(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Mi[e.combine]||`ENVMAP_BLENDING_NONE`}function Pi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ki(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ji(n),d=Ni(n),f=hi(n),p=gi(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vi).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vi).join(`
`),g.length>0&&(g+=`
`)):(h=[Di(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(vi).join(`
`),g=[Di(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:fi(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,ui(`linearToOutputTexel`,n.outputColorSpace),mi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(vi).join(`
`)),o=Si(o),o=yi(o,n),o=bi(o,n),s=Si(s),s=yi(s,n),s=bi(s,n),o=Ti(o),s=Ti(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ri(i,i.VERTEX_SHADER,v),x=ri(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=li(i,b,`vertex`),n=li(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):J(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ni(i,m),w=_i(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ii)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ai++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Fi=0,Ii=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Li(e),t.set(e,n)),n}},Li=class{constructor(e){this.id=Fi++,this.code=e,this.usedTimes=0}};function Ri(e){return e===1030||e===37490||e===36285}function zi(e,t,n,r,i,a){let o=new Ee,s=new Ii,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&J(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=pn[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,P=i.dispersion>0,F=i.retroreflectivity>0,he=i.iridescence>0,I=i.sheen>0,L=i.transmission>0,ge=fe&&!!i.anisotropyMap,_e=pe&&!!i.clearcoatMap,ve=pe&&!!i.clearcoatNormalMap,ye=pe&&!!i.clearcoatRoughnessMap,be=me&&!!i.diffuseRoughnessMap,xe=he&&!!i.iridescenceMap,Se=he&&!!i.iridescenceThicknessMap,R=I&&!!i.sheenColorMap,z=I&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=L&&!!i.transmissionMap,B=L&&!!i.thicknessMap,De=!!i.gradientMap,Oe=!!i.alphaMap,ke=i.alphaTest>0,V=!!i.alphaHash,Ae=!!i.extensions,je=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(je=e.toneMapping);let H=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,U={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?H.length-1:null,envMapSize:re?H[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Ri(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ge,clearcoat:pe,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:me,diffuseRoughnessMap:be,dispersion:P,retroreflection:F,iridescence:he,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:I,sheenColorMap:R,sheenRoughnessMap:z,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:L,transmissionMap:Ee,thicknessMap:B,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ke,alphaHash:V,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:R&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:B&&p(i.thicknessMap.channel),alphaMapUv:Oe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Oe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Ht.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ae&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return U.vertexUv1s=c.has(1),U.vertexUv2s=c.has(2),U.vertexUv3s=c.has(3),c.clear(),U}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=pn[t];n=he.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Pi(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Bi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Vi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Hi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ui(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Vi),r.length>1&&r.sort(t||Hi),i.length>1&&i.sort(t||Hi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Wi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ui,e.set(t,[i])):n>=r.length?(i=new Ui,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Gi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new K};break;case`SpotLight`:n={position:new I,direction:new I,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}function Ki(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new en};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new en,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var qi=0;function Ji(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Yi(e){let t=new Gi,n=Ki(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new I);let i=new I,a=new _t,o=new _t;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Ji);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=qi++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Xi(e){let t=new Yi(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Zi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Xi(e),t.set(n,[a])):r>=i.length?(a=new Xi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Qi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$i=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ea=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],ta=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],na=new _t,ra=new I,ia=new I;function aa(e,t,n){let r=new Ie,i=new en,a=new en,o=new Ue,s=new Lt,c=new it,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new en},radius:{value:4}},vertexShader:Qi,fragmentShader:$i}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ut;m.setAttribute(`position`,new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new $e(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(J(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){J(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){J(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new G(i.x,i.y,{format:Qe,type:z,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new bt(i.x,i.y,we),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ge,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=st,d.map.depthTexture.magFilter=st}else l.isPointLight?(d.map=new Sn(i.x),d.map.depthTexture=new qt(i.x,xe)):(d.map=new G(i.x,i.y),d.map.depthTexture=new bt(i.x,i.y,xe)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ge,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ye,d.map.depthTexture.magFilter=Ye):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=st,d.map.depthTexture.magFilter=st);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ra.setFromMatrixPosition(l.matrixWorld),e.position.copy(ra),ia.copy(e.position),ia.add(ea[t]),e.up.copy(ta[t]),e.lookAt(ia),e.updateMatrixWorld(),n.makeTranslation(-ra.x,-ra.y,-ra.z),na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(na,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new G(i.x,i.y,{format:Qe,type:z}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function oa(e,t){function n(){let t=!1,n=new Ue,r=null,i=new Ue(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=dt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),M=te>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Ue().fromArray(ie),se=new Ue().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),L(!1),ge(1),ue(e.CULL_FACE),he(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let P={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};P[103]=e.MIN,P[104]=e.MAX;let F={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(P[n],P[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(F[r],F[i],F[o],F[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function I(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),L(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function L(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(M&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function ye(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+ee-1),N!==t&&(e.activeTexture(t),N=t)}function xe(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+ee-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Se(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function R(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function z(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function V(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function H(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function U(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Me(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ne(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:he,setMaterial:I,setFlipSided:L,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:R,compressedTexImage3D:z,texImage2D:ke,texImage3D:V,pixelStorei:je,getParameter:Ae,updateUBOMapping:Me,uniformBlockBinding:Ne,texStorage2D:De,texStorage3D:Oe,texSubImage2D:Ce,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ee,scissor:H,viewport:U,reset:Pe}}function sa(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new en,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Nt(`canvas`)}function v(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),J(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&J(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];J(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||J(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?zt:Ht.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,J(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function N(t,i){let a=r.get(t);if(t.isVideoTexture&&_e(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)J(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)J(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[ot]:e.REPEAT,[pt]:e.CLAMP_TO_EDGE,[Vt]:e.MIRRORED_REPEAT},ae={[st]:e.NEAREST,[Mt]:e.NEAREST_MIPMAP_NEAREST,[ft]:e.NEAREST_MIPMAP_LINEAR,[Ye]:e.LINEAR,[me]:e.LINEAR_MIPMAP_NEAREST,[Pe]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&J(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Ht.getPrimaries(Ht.workingColorSpace),r=o.colorSpace===``?null:Ht.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=ve(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===H,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Ke(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Ke(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ye(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ye(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Ht.getPrimaries(Ht.workingColorSpace),r=o.colorSpace===``?null:Ht.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ve(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);se(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===H,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ye(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,L(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function P(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,L(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,L(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function F(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=L(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)F(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?F(i.__webglFramebuffer[0],t,0):F(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),P(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),P(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let I=[];function L(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ht.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&J(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&J(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ge(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=L(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),P(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(I.length=0,I.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&I.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,I))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function ca(e,t){function n(n,r=``){let i,a=Ht.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var la=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ua=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,da=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ne(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:la,fragmentShader:ua,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fa=class extends Ae{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new da,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new en,C=null,w=null,T=new Ze;T.viewport=new Ue;let E=new Ze;E.viewport=new Ue;let D=[T,E],O=new Ct,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new We,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new We,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new We,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?H:ge,a=_.stencil?je:xe);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new G(d.textureWidth,d.textureHeight,{format:Me,type:yt,depthTexture:new bt(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new G(f.framebufferWidth,f.framebufferHeight,{format:Me,type:yt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Kt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let N=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Ze,o.layers.enable(n),o.viewport=new Ue,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ne,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}N&&N(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new dn;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){N=e},this.dispose=function(){}}},pa=new _t,ma=new q;ma.set(-1,0,0,0,1,0,0,0,1);function ha(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Xe(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(pa.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ma),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ga(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?J(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):J(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var _a=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),va=null;function ya(){return va===null&&(va=new ve(_a,16,16,Qe,z),va.name=`DFG_LUT`,va.minFilter=Ye,va.magFilter=Ye,va.wrapS=pt,va.wrapT=pt,va.generateMipmaps=!1,va.needsUpdate=!0),va}var ba=class{constructor(e={}){let{canvas:t=De(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=yt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([St,kt,Bt]),g=new Set([yt,xe,Le,je,Te,ke]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Ut;let j=0,ee=0,M=null,te=-1,ne=null,N=new Ue,re=new Ue,ie=null,ae=new K(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new Ue(0,0,se,ce),pe=new Ue(0,0,se,ce),me=!1,P=new Ie,F=new $t,he=!1,L=!1,ge=new _t,_e=new I,ve=new Ue,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Se(){return M===null?le:1}let R=n;function we(e,n){return t.getContext(e,n)}let Ee,Oe,V,Ae,H,U,Me,Ne,Re,ze,Be,W,Ve,He,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,tt,!1),t.addEventListener(`webglcontextrestored`,nt,!1),t.addEventListener(`webglcontextcreationerror`,rt,!1),R===null){let t=`webgl2`;if(R=we(t,e),R===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}$e()}catch(e){throw t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),B(`WebGLRenderer: `+e.message),e}function $e(){Ee=new Bn(R),Ee.init(),Xe=new ca(R,Ee),Oe=new bn(R,Ee,e,Xe),V=new oa(R,Ee),Oe.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),Ae=new Un(R),H=new Bi,U=new sa(R,Ee,V,H,Oe,Xe,Ae),Me=new zn(T),Ne=new fn(R),Ze=new vn(R,Ne),Re=new Vn(R,Ne,Ae,Ze),ze=new Gn(R,Re,Ne,Ze,Ae),qe=new Wn(R,Oe,U),We=new xn(H),Be=new zi(T,Me,Ee,Oe,Ze,We),W=new ha(T,H),Ve=new Wi,He=new Zi(Ee),Ke=new _n(T,Me,V,ze,p,s),Ge=new aa(T,ze,Oe),Qe=new ga(R,Ae,Oe,V),Je=new yn(R,Ee,Ae),Ye=new Hn(R,Ee,Ae),Ae.programs=Be.programs,T.capabilities=Oe,T.extensions=Ee,T.properties=H,T.renderLists=Ve,T.shadowMap=Ge,T.state=V,T.info=Ae}m!==1009&&(w=new qn(m,t.width,t.height,o,r,i));let et=new fa(T,R);this.xr=et,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){et.isPresenting?J(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){J(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),V.viewport(N.copy(fe).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),V.scissor(re.copy(pe).multiplyScalar(Se()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){V.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Ke.getClearColor(),r=Ke.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),Ke.dispose(),Ve.dispose(),He.dispose(),U.dispose(),H.dispose(),Me.dispose(),ze.dispose(),Re.dispose(),Ze.dispose(),Qe.dispose(),Be.dispose(),et.dispose(),et.removeEventListener(`sessionstart`,dt),et.removeEventListener(`sessionend`,ft),pt.stop()};function tt(e){e.preventDefault(),Fe(`WebGLRenderer: Context Lost.`),E=!0}function nt(){Fe(`WebGLRenderer: Context Restored.`),E=!1;let e=Ae.autoReset,t=Ge.enabled,n=Ge.autoUpdate,r=Ge.needsUpdate,i=Ge.type;$e(),Ae.autoReset=e,Ge.enabled=t,Ge.autoUpdate=n,Ge.needsUpdate=r,Ge.type=i}function rt(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function it(e){let t=e.target;t.removeEventListener(`dispose`,it),at(t)}function at(e){ot(e),H.remove(e)}function ot(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ze.setup(i,r,s,n,c);let h,g=Je;if(c!==null&&(h=Ne.get(c),g=Ye,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*Se()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ne.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function st(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&We.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=He.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),L=this.localClippingEnabled,he=We.init(this.clippingPlanes,L),he===!0&&We.setGlobalState(this.clippingPlanes,t),D!==null&&Ge.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];st(o,n,t,e),r.add(o)}else st(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let lt=null;function ut(e){lt&&lt(e)}function dt(){pt.stop()}function ft(){pt.start()}let pt=new dn;pt.setAnimationLoop(ut),typeof self<`u`&&pt.setContext(self),this.setAnimationLoop=function(e){lt=e,et.setAnimationLoop(e),e===null?pt.stop():pt.start()},et.addEventListener(`sessionstart`,dt),et.addEventListener(`sessionend`,ft),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=et.enabled===!0&&et.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(t),t=et.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=He.get(e,C.length),x.init(t),x.state.textureUnits=U.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?F.setFromArrayCamera(t):P.setFromProjectionMatrix(ge,Ce,t.reversedDepth),L=this.localClippingEnabled,he=We.init(this.clippingPlanes,L),b=Ve.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&mt(e,t,-1/0,T.sortObjects)}mt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),be=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,be&&Ke.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&We.beginShadows();let i=x.state.shadowsArray;if(Ge.render(i,e,t),he===!0&&We.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gt(n,r,e,i[t]);be&&Ke.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ht(b,e,n,n.viewport)}}else r.length>0&&gt(n,r,e,t),be&&Ke.render(e),ht(b,e,t)}M!==null&&ee===0&&(U.updateMultisampleRenderTarget(M),U.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ze.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],U.setTextureUnits(x.state.textureUnits),he===!0&&We.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function mt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?F:P;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=ze.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?F:P;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mt(i[e],t,n,r)}function ht(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&We.setGlobalState(T.clippingPlanes,n),r&&V.viewport(N.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function gt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new G(1,1,{generateMipmaps:!0,type:e?z:yt,minFilter:Pe,samples:Math.max(4,Oe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(0xffffff,.5),T.clear(),be&&Ke.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&We.setGlobalState(T.clippingPlanes,r),vt(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bt(o,t,n,s,l,c)}}function bt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function xt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ct(e,t,n){t.isScene!==!0&&(t=ye);let r=H.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Me.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,it),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=Be.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=We.uniform),Et(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wt(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ni.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=ye),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Ht.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Me.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),b=x.state.lights;if(he===!0&&(L===!0||e!==ne)){let t=e===ne&&r.id===te;We.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==We.numPlanes||v.numIntersection!==We.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?wt(r,t,i,s,h):Ct(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(V.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,_e.setFromMatrixPosition(e.matrixWorld)),Oe.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,U),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,U),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,U),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,U)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,U),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,U),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,U));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&qe.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=ya()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Ot(j,k),a&&r.fog===!0&&W.refreshFogUniforms(j,a),W.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}ni.upload(R,Tt(v),j,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ni.upload(R,Tt(v),j,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Qe.update(n,w),Qe.bind(n,w)}}return w}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,V.viewport(N),V.scissor(re),V.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else N.copy(fe).multiplyScalar(le).floor(),re.copy(pe).multiplyScalar(le).floor(),ie=me;if(n!==0&&(r=O),V.bindFramebuffer(R.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(N),V.scissor(re),V.setScissorTest(ie),i){let r=H.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}te=-1};function jt(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Oe.textureFormatReadable(e.format),t.__typeReadable=Oe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,Xe.convert(c),Xe.convert(l),a)}finally{let e=M===null?null:H.get(M).__webglFramebuffer;V.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,Xe.convert(l),Xe.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=M===null?null:H.get(M).__webglFramebuffer;V.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ct(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Xe.convert(t.format),_=Xe.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=R.TEXTURE_2D),V.activeTexture(R.TEXTURE0),V.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(R.UNPACK_ROW_LENGTH),b=V.getParameter(R.UNPACK_IMAGE_HEIGHT),x=V.getParameter(R.UNPACK_SKIP_PIXELS),S=V.getParameter(R.UNPACK_SKIP_ROWS),C=V.getParameter(R.UNPACK_SKIP_IMAGES);V.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(R.UNPACK_SKIP_PIXELS,l),V.pixelStorei(R.UNPACK_SKIP_ROWS,u),V.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);V.bindFramebuffer(R.READ_FRAMEBUFFER,null),V.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(R.READ_FRAMEBUFFER,k),V.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);V.bindFramebuffer(R.READ_FRAMEBUFFER,null),V.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(R.UNPACK_ROW_LENGTH,y),V.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(R.UNPACK_SKIP_PIXELS,x),V.pixelStorei(R.UNPACK_SKIP_ROWS,S),V.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,V.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ce}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}},xa=class extends Tt{constructor(e=document.createElement(`div`)){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position=`absolute`,this.element.style.userSelect=`none`,this.element.setAttribute(`draggable`,!1),this.center=new en(.5,.5),this.rotation2D=0,this.addEventListener(`removed`,function(){this.traverse(function(e){e.element&&e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}},Sa=new I,Ca=new _t,wa=new _t,Ta=new I,Ea=new I,Da=class{constructor(e={}){let t=this,n,r,i,a,o={objects:new WeakMap},s=e.element===void 0?document.createElement(`div`):e.element;s.style.overflow=`hidden`,this.domElement=s,this.sortObjects=!0,this.getSize=function(){return{width:n,height:r}},this.render=function(e,t){e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ca.copy(t.matrixWorldInverse),wa.multiplyMatrices(t.projectionMatrix,Ca),l(e,e,t),this.sortObjects&&f(e)},this.setSize=function(e,t){n=e,r=t,i=n/2,a=r/2,s.style.width=e+`px`,s.style.height=t+`px`};function c(e){e.isCSS2DObject&&(e.element.style.display=`none`);for(let t=0,n=e.children.length;t<n;t++)c(e.children[t])}function l(e,n,r){if(e.visible===!1)c(e);else{if(e.isCSS2DObject){Sa.setFromMatrixPosition(e.matrixWorld),Sa.applyMatrix4(wa);let c=Sa.z>=-1&&Sa.z<=1&&e.layers.test(r.layers)===!0,l=e.element;if(l.style.display=c===!0?``:`none`,c===!0){e.onBeforeRender(t,n,r);let o=100*e.center.x,c=100*e.center.y;l.style.transformOrigin=`${o}% ${c}%`;let u=-e.rotation2D,d=Sa.x*i+i,f=-Sa.y*a+a;l.style.transform=`translate(${-o}%, ${-c}%) translate(${d}px, ${f}px) rotate(${u}rad)`,l.parentNode!==s&&s.appendChild(l),e.onAfterRender(t,n,r)}let d={distanceToCameraSquared:u(r,e)};o.objects.set(e,d)}for(let t=0,i=e.children.length;t<i;t++)l(e.children[t],n,r)}}function u(e,t){return Ta.setFromMatrixPosition(e.matrixWorld),Ea.setFromMatrixPosition(t.matrixWorld),Ta.distanceToSquared(Ea)}function d(e){let t=[];return e.traverseVisible(function(e){e.isCSS2DObject&&t.push(e)}),t}function f(e){let t=d(e).sort(function(e,t){return e.renderOrder===t.renderOrder?o.objects.get(e).distanceToCameraSquared-o.objects.get(t).distanceToCameraSquared:t.renderOrder-e.renderOrder}),n=t.length;for(let e=0,r=t.length;e<r;e++)t[e].element.style.zIndex=n-e}}},Oa=e=>Math.atan2(Math.sin(e),Math.cos(e)),ka=(e,t)=>1-Math.exp(-e*t),Aa=(e,t)=>e+Math.random()*(t-e),ja=(e,t,n)=>Math.min(n,Math.max(t,e)),Ma=class{loop;length;cum;xs;zs;n;constructor(e,t){this.loop=t,this.n=e.length+ +!!t,this.xs=new Float64Array(this.n),this.zs=new Float64Array(this.n);for(let t=0;t<this.n;t++){let n=e[t%e.length];this.xs[t]=n[0],this.zs[t]=n[1]}this.cum=new Float64Array(this.n);for(let e=1;e<this.n;e++)this.cum[e]=this.cum[e-1]+Math.hypot(this.xs[e]-this.xs[e-1],this.zs[e]-this.zs[e-1]);this.length=this.cum[this.n-1]}norm(e){let t=this.length;return t<=0?0:this.loop?e>=0&&e<t?e:(e%t+t)%t:Math.min(t,Math.max(0,e))}sAt(e){return this.cum[Math.max(0,Math.min(this.n-1,e))]}piece(e){e=this.norm(e);let t=0,n=this.n-1;for(;n-t>1;){let r=t+n>>1;this.cum[r]<=e?t=r:n=r}return t}at(e,t){if(this.n<2)return t.x=this.xs[0]??0,t.z=this.zs[0]??0,t;e=this.norm(e);let n=this.piece(e),r=this.cum[n+1]-this.cum[n],i=r>1e-9?(e-this.cum[n])/r:0;return t.x=this.xs[n]+(this.xs[n+1]-this.xs[n])*i,t.z=this.zs[n]+(this.zs[n+1]-this.zs[n])*i,t}tangent(e,t){if(this.n<2)return t.x=0,t.z=1,t;let n=this.piece(e);for(;n<this.n-2&&this.cum[n+1]-this.cum[n]<1e-9;)n++;let r=this.xs[n+1]-this.xs[n],i=this.zs[n+1]-this.zs[n],a=Math.hypot(r,i)||1;return t.x=r/a,t.z=i/a,t}nearestS(e,t){let n=0,r=1/0;for(let i=0;i<this.n-1;i++){let a=this.xs[i],o=this.zs[i],s=this.xs[i+1]-a,c=this.zs[i+1]-o,l=s*s+c*c,u=l>1e-12?Math.max(0,Math.min(1,((e-a)*s+(t-o)*c)/l)):0,d=a+s*u,f=o+c*u,p=(e-d)**2+(t-f)**2;p<r&&(r=p,n=this.cum[i]+Math.sqrt(l)*u)}return n}},Na={dog:.8,cat:.6,iguana:0};function Pa(e,t,n){let r=e.root,i=Ot(t,`#e8e0b0`,.35),a=Ot(t,`#2d3038`,.35);e.box(r,0,.05,-.02,.2,.12,.42,t),e.box(r,0,.045,-.02,.16,.02,.36,i,{cast:!1}),e.box(r,0,.17,-.02,.025,.05,.36,a,{cast:!1});for(let[n,i]of[[.12,.12],[-.12,.12],[.12,-.14],[-.12,-.14]])e.box(r,n,0,i,.05,.08,.06,t,{rz:n>0?.4:-.4});e.mesh(r,new Xt(.06,.6,6),t,0,.1,-.53,{rx:-Math.PI/2}),e.finalize();let o=new He;o.position.set(0,.13,.2),r.add(o);let s=(t,r,i,a,s)=>{let c=new $e(t,e.mat(r));c.position.set(i,a,s),c.castShadow=!0,o.add(c),n.add(t)};return s(new Y(.11,.09,.17),t,0,0,.06),s(new Y(.03,.07,.08),i,0,-.07,.04),s(new Y(.115,.02,.02),`#2d3038`,0,.02,.09),o}var Fa=class{def;leader;id;root;offstage;x;z;heading;shown=!0;talking=!1;holdLeft=0;speedNow=0;y;path=null;pathAt=0;nextPick;lastPath=-99;spot=0;phase=0;hop=0;head=null;bobNext;bobLeft=0;target={x:0,z:0};constructor(e,t,n,r){this.def=e,this.leader=r,this.id=e.id,this.offstage=!!e.offstage,this.x=e.home[0],this.z=e.home[1],this.y=e.homeY??0,this.heading=e.facing??0;let i=new Rt(t);e.kind===`iguana`?this.head=Pa(i,e.color,n):(e.kind===`cat`?an(i,0,0,0,e.color):un(i,0,0,0,e.color),i.finalize()),i.disposables.forEach(e=>n.add(e)),this.root=i.root,this.nextPick=Aa(3,10),this.bobNext=Aa(5,9),r&&(this.x=r.x,this.z=r.z,this.heading=r.heading),this.root.position.set(this.x,this.y,this.z),this.root.rotation.y=this.heading}get resting(){return this.speedNow<.05}hold(e){this.holdLeft=Math.max(this.holdLeft,e)}perk(){this.hop=1,this.head&&(this.bobLeft=1.2)}update(e,t,n){this.speedNow=0,this.holdLeft>0&&(this.holdLeft-=e);let r=t.px-this.x,i=t.pz-this.z,a=Math.hypot(r,i),o=this.heading,s=0,c=!1,l=this.talking||this.holdLeft>0,u=this.leader;if(u){this.shown=u.shown;let n=u.heading,a=.4,d=-.8,f=u.x+a*Math.cos(n)+d*Math.sin(n),p=u.z-a*Math.sin(n)+d*Math.cos(n);!this.offstage&&!t.nav.isFree(f,p)&&(f=u.x-.9*Math.sin(n),p=u.z-.9*Math.cos(n));let m=f-this.x,h=p-this.z,g=Math.hypot(m,h);if(l)o=Math.atan2(r,i);else if(!u.shown||g>4)c=this.x!==f||this.z!==p,this.x=f,this.z=p,o=n;else if(g>.05){let t=Math.min(g,Math.max(u.speedNow*1.3,g*2)*e);this.x+=m/g*t,this.z+=h/g*t,s=t,o=g>.25?Math.atan2(m,h):n}else o=n}else if(this.def.kind===`iguana`)this.bobNext-=e,this.bobNext<=0&&(this.bobLeft=1.2,this.bobNext=Aa(5,9));else if(this.def.wander?.length){let n=a<1.2;if(this.path&&!l&&!n){let t=this.path[this.pathAt],n=t.x-this.x,r=t.z-this.z,i=Math.hypot(n,r),a=Math.min(i,Na[this.def.kind]*e);i>.001&&(this.x+=n/i*a,this.z+=r/i*a,s=a,o=Math.atan2(n,r)),i-a<.03&&(this.pathAt++,this.pathAt>=this.path.length&&(this.path=null,this.nextPick=Aa(8,16)))}else!this.path&&!l&&(this.nextPick-=e,this.nextPick<=0&&t.clock-this.lastPath>=6&&this.pick(t));l&&(o=Math.atan2(r,i))}else l&&(o=Math.atan2(r,i));if(this.speedNow=s/Math.max(e,1e-4),this.heading+=Oa(o-this.heading)*ka(6,e),!n&&s===0&&!c)return;this.phase+=s*9,this.hop=Math.max(0,this.hop-e*2.5);let d=Math.abs(Math.sin(this.phase))*.025+Math.sin(this.hop*Math.PI)*.12;if(this.root.position.set(this.x,this.y+d,this.z),this.root.rotation.y=this.heading,this.head&&(this.bobLeft=Math.max(0,this.bobLeft-e),this.head.position.y=.13+(this.bobLeft>0?Math.abs(Math.sin(this.bobLeft*Math.PI*2.5))*.035:0)),!n)return;let f=1+Math.sin(t.time*2.6+this.x)*.015*(this.speedNow<.05);this.root.scale.set(1,ja(f,.95,1.05),1)}pick(e){let t=this.def.wander??[];if(!t.length)return;this.spot=t.length>1?(this.spot+1+Math.floor(Math.random()*(t.length-1)))%t.length:0;let n=t[this.spot],r=Math.random()*Math.PI*2,i=Math.sqrt(Math.random())*n.r;if(this.target.x=n.at[0]+Math.sin(r)*i,this.target.z=n.at[1]+Math.cos(r)*i,this.def.onProp){this.target.x=n.at[0],this.target.z=n.at[1],this.path=[{x:this.target.x,z:this.target.z}],this.pathAt=0;return}!this.offstage&&!e.mask.canStop(this.target.x,this.target.z)&&(this.target.x=n.at[0],this.target.z=n.at[1]),this.lastPath=e.clock;let a=this.offstage?[{x:this.target.x,z:this.target.z}]:e.nav.findPath(this.x,this.z,this.target.x,this.target.z);this.path=a&&a.length?a:null,this.pathAt=0,this.path||(this.nextPick=Aa(8,16))}},Ia=2.6,La=2.1,Ra=1.6,za=class{bounds;cell;cols;rows;flags;constructor(e,t,n,r,i,a,o){this.bounds=e,this.cell=t;let s=this.cols=Math.max(1,Math.ceil((e.maxX-e.minX)/t)),c=this.rows=Math.max(1,Math.ceil((e.maxZ-e.minZ)/t)),l=this.flags=new Uint8Array(s*c);for(let e=0;e<c;e++)for(let t=0;t<s;t++)n.isFree(this.cx(t),this.cz(e))||(l[e*s+t]=128);let u=new Uint16Array(s*c),d=new Uint16Array(s*c);for(let e=0;e<c;e++){let t=0;for(;t<s;){if(l[e*s+t]&128){t++;continue}let n=t;for(;n<s&&!(l[e*s+n]&128);)n++;for(let r=t;r<n;r++)u[e*s+r]=n-t;t=n}}for(let e=0;e<s;e++){let t=0;for(;t<c;){if(l[t*s+e]&128){t++;continue}let n=t;for(;n<c&&!(l[n*s+e]&128);)n++;for(let r=t;r<n;r++)d[r*s+e]=n-t;t=n}}let f=new Uint8Array(s*c);for(let e=0;e<s*c;e++)!(l[e]&128)&&Math.min(u[e],d[e])*t<Ra&&(f[e]=1);for(let e=0;e<c;e++)for(let t=0;t<s;t++)if(f[e*s+t])for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let i=e+n,a=t+r;i>=0&&a>=0&&i<c&&a<s&&!(l[i*s+a]&128)&&(l[i*s+a]|=1)}for(let e of r)this.disc(e.x,e.z,Ia,2);for(let e of i)this.disc(e.x,e.z,La,4);a&&this.rect(a,8);for(let e of o)this.rect(e.rect,16)}cx(e){return this.bounds.minX+(e+.5)*this.cell}cz(e){return this.bounds.minZ+(e+.5)*this.cell}disc(e,t,n,r){let i=Math.max(0,Math.floor((e-n-this.bounds.minX)/this.cell)),a=Math.min(this.cols-1,Math.floor((e+n-this.bounds.minX)/this.cell)),o=Math.max(0,Math.floor((t-n-this.bounds.minZ)/this.cell)),s=Math.min(this.rows-1,Math.floor((t+n-this.bounds.minZ)/this.cell));for(let c=o;c<=s;c++)for(let o=i;o<=a;o++)Math.hypot(this.cx(o)-e,this.cz(c)-t)<n&&(this.flags[c*this.cols+o]|=r)}rect(e,t){let[n,r,i,a]=e;for(let e=0;e<this.rows;e++){let o=this.cz(e);if(!(o<i||o>a))for(let i=0;i<this.cols;i++){let a=this.cx(i);a>=n&&a<=r&&(this.flags[e*this.cols+i]|=t)}}}inside(e,t){let n=this.bounds;return e>=n.minX&&e<n.maxX&&t>=n.minZ&&t<n.maxZ}at(e,t){if(!this.inside(e,t))return 128;let n=Math.min(this.cols-1,Math.floor((e-this.bounds.minX)/this.cell)),r=Math.min(this.rows-1,Math.floor((t-this.bounds.minZ)/this.cell));return this.flags[r*this.cols+n]}canStop(e,t){return this.at(e,t)===0}isNarrow(e,t){return!!(this.at(e,t)&1)}isRoad(e,t){return!!(this.at(e,t)&8)}nearestStop(e,t,n){if(this.canStop(e,t))return{x:e,z:t};let r=Math.ceil(n/this.cell),i=Math.floor((e-this.bounds.minX)/this.cell),a=Math.floor((t-this.bounds.minZ)/this.cell),o=null,s=n;for(let n=-r;n<=r;n++)for(let c=-r;c<=r;c++){let r=i+c,l=a+n;if(r<0||l<0||r>=this.cols||l>=this.rows||this.flags[l*this.cols+r]!==0)continue;let u=this.cx(r),d=this.cz(l),f=Math.hypot(u-e,d-t);f<=s&&(s=f,o={x:u,z:d})}return o}},Ba=3;function Va(){return!1}var Ha=class{root=new He;lines;points;pos;dyn;constructor(e,t,n){let r=[],i=[],a=new K,o=(e,t,n,o,s,c=.08)=>{r.push(e,c,t,n,c,o),a.set(s),i.push(a.r,a.g,a.b,a.r,a.g,a.b)},s=(e,t,n,r,i)=>{o(e,n,t,n,i),o(t,n,t,r,i),o(t,r,e,r,i),o(e,r,e,n,i)},c={x:0,z:0},l={x:0,z:0};for(let t of e.routes.values()){let e=t.line.length,n=Math.max(2,Math.ceil(e/.5));for(let r=0;r<n;r++)t.line.at(e*r/n,c),t.line.at(e*(r+1)/n,l),o(c.x,c.z,l.x,l.z,t.offstage?`#2fbf71`:`#1f8f4f`,.1);for(let e of t.pauses)t.line.at(e.s,c),o(c.x-.2,c.z-.2,c.x+.2,c.z+.2,`#e040fb`,.12),o(c.x-.2,c.z+.2,c.x+.2,c.z-.2,`#e040fb`,.12)}for(let t of e.zones)s(t.rect[0],t.rect[1],t.rect[2],t.rect[3],`#00bcd4`);for(let t of e.keepClear)s(t.rect[0],t.rect[1],t.rect[2],t.rect[3],`#9c27b0`);for(let t of e.lanes.values()){let e=t.length,n=Math.max(2,Math.ceil(+e));for(let r=0;r<n;r++)t.at(e*r/n,c),t.at(e*(r+1)/n,l),o(c.x,c.z,l.x,l.z,`#ffffff`,.1)}let u=e.roads;if(u){s(u.rect[0],u.rect[1],u.rect[2],u.rect[3],`#2196f3`);let e=u.crossing[n];e&&s(e[0],e[1],u.crossingZ[0],u.crossingZ[1],`#90caf9`)}this.dyn=r.length/3;for(let e=0;e<12;e++)o(0,0,0,0,`#ff3d00`,.15);this.pos=new Float32Array(r);let d=new ut;d.setAttribute(`position`,new at(this.pos,3).setUsage(vt)),d.setAttribute(`color`,new at(new Float32Array(i),3)),this.lines=new Ge(d,new qe({vertexColors:!0,depthTest:!1,transparent:!0})),this.lines.renderOrder=999,this.lines.frustumCulled=!1;let f=e.mask,p=[],m=[];for(let e=0;e<f.rows;e++)for(let t=0;t<f.cols;t++){let n=f.flags[e*f.cols+t];if(!n||n&128)continue;let r=n&1?`#f44336`:n&2?`#ff9800`:n&4?`#ffeb3b`:n&8?`#2196f3`:n&16?`#9c27b0`:`#ffffff`;a.set(r),p.push(f.bounds.minX+(t+.5)*f.cell,.06,f.bounds.minZ+(e+.5)*f.cell),m.push(a.r,a.g,a.b)}let h=new ut;h.setAttribute(`position`,new at(new Float32Array(p),3)),h.setAttribute(`color`,new at(new Float32Array(m),3)),this.points=new nt(h,new Yt({size:.09,vertexColors:!0,depthTest:!1,transparent:!0,opacity:.8})),this.points.renderOrder=998,this.points.frustumCulled=!1,this.root.add(this.lines,this.points),console.groupCollapsed(`[ambient] ${t}/${n}: prepare() dropped ${e.dropped}, register warnings ${e.warnings.length}`);for(let t of e.report)console.info(t);for(let t of e.warnings)console.info(`register: ${t}`);console.groupEnd()}update(e){let t=this.pos;for(let n=0;n<Ba;n++){let r=e[n],i=(this.dyn+n*8)*3;if(!r){t.fill(0,i,i+24);continue}let a=Math.sin(r.heading),o=Math.cos(r.heading),s=r.L/2,c=r.W/2,l=[s*a+c*o,s*a-c*o,-s*a-c*o,-s*a+c*o],u=[s*o-c*a,s*o+c*a,-s*o+c*a,-s*o-c*a];for(let e=0;e<4;e++){let n=(e+1)%4,a=i+e*6;t[a]=r.x+l[e],t[a+1]=.15,t[a+2]=r.z+u[e],t[a+3]=r.x+l[n],t[a+4]=.15,t[a+5]=r.z+u[n]}}this.lines.geometry.attributes.position.needsUpdate=!0}dispose(){this.root.removeFromParent(),this.lines.geometry.dispose(),this.lines.material.dispose(),this.points.geometry.dispose(),this.points.material.dispose()}},Ua=[`#e84a6a`,`#f2c14e`,`#e86aa6`];function Wa(e,t,n){if(!e.length)return null;let r=new Rt(t);for(let n of e)if(n===`house-front-sidewalk`){r.patch(-24,6.3,24,8.4,`#cfc8bb`,.02),r.box(r.root,0,0,8.475,48,.1,.15,`#a9a39a`,{cast:!1}),r.box(r.root,10.9,0,6.4,1.4,.42,.45,`#c9b9a0`);let e=t===`chinese`?`#e4e0d8`:`#e8cfa6`,n=t===`chinese`?`#a9a6a0`:`#c49a6c`;for(let[t,i]of[[-24,-8.6],[8.6,24]])r.box(r.root,(t+i)/2,0,6.05,i-t,.9,.2,e),r.box(r.root,(t+i)/2,.9,6.05,i-t,.05,.26,n,{cast:!1})}else if(n===`house-back-lane`){r.patch(-24,-17.4,24,-15.2,`#d8cdb8`,.02);for(let e of[-11.6,-13.2]){cn(r,9.9,e,.9);for(let t=0;t<5;t++){let n=t/5*Math.PI*2+e;r.ball(r.root,9.9+Math.sin(n)*.3,.42+t%2*.12,e+Math.cos(n)*.3,.06,Ua[t%Ua.length],{cast:!1})}}}return r.finalize(),r.disposables.forEach(e=>n.add(e)),r.root}var Ga=`vertex-colors`,Ka=new At,qa=`#2b2523`,Ja=`#8a3d38`,Ya=`#3b302a`,Xa=(e,t)=>1-Math.exp(-e*t);function Za(e,t,n){return`#`+new K(e).lerp(new K(t),n).getHexString()}function Qa(e){let t=new K(e);return .2126*t.r+.7152*t.g+.0722*t.b}var $a={wave:1.7,nod:1.1,laugh:1.4,think:2.2,shrug:1.3,point:1.8,give:1.8},eo=class{root=new He;heading=0;sitting=!1;headTurn=0;thinking=!1;body=new He;head=new He;armL=new He;armR=new He;legL;legR;phase=0;walkBlend=0;talkLeft=0;gestureKind=null;gestureLeft=0;holdsTray;holdsCan;geometries=[];constructor(e,t){let n=new Set(e.extras??[]);this.holdsTray=n.has(`tray`),this.holdsCan=n.has(`waterCan`);let r=e.shoes??`#3a3a3e`,i=(e,t,n,r,i,a,o={})=>{let s=new $e(t,Ka);return s.userData.color=n,s.position.set(r,i,a),s.rotation.set(o.rx??0,o.ry??0,o.rz??0),s.scale.set(o.sx??1,o.sy??1,o.sz??1),e.add(s),s},a=(e,t,n,r,a,o,s=0)=>i(e,t,n,r,a,o,{rx:s});this.root.add(this.body);let o=Qa(r)<.3?`#e9e3d8`:`#3a3a3e`,s=t=>{let n=new He;n.position.set(t,.55,0);let s=new He;return s.position.y=-.28,n.add(s),a(n,new mt(.085,.16,4,10),e.bottom,0,-.14,0),a(s,new mt(.075,.14,4,10),e.skirt?e.skin:e.bottom,0,-.13,0),i(s,new Y(.125,.075,.17),r,0,-.215,0),i(s,new W(.064,12,8),r,0,-.232,.09,{sx:.98,sy:.62,sz:1.05}),i(s,new Y(.135,.026,.25),o,0,-.265,.035),this.body.add(n),{hip:n,knee:s}};this.legL=s(.11),this.legR=s(-.11),e.skirt?a(this.body,new L(.21,.31,.34,18),e.bottom,0,.6,0):(a(this.body,new L(.21,.22,.2,18),e.bottom,0,.6,0),i(this.body,new L(.223,.224,.045,18),Ya,0,.705,0),i(this.body,new Y(.06,.05,.02),`#c9b48a`,0,.705,.222)),a(this.body,new mt(.23,.36,6,16),e.top,0,1,0),i(this.body,new _e(.088,.026,6,16),e.top,0,1.392,.004,{rx:Math.PI/2}),i(this.body,new L(.066,.072,.16,12),e.skin,0,1.44,0);for(let[t,n]of[[this.armL,.29],[this.armR,-.29]]){let r=Math.sign(n);t.position.set(n,1.3,0),i(t,new W(.078,12,10),e.top,0,-.035,0),a(t,new mt(.062,.3,4,10),e.top,0,-.2,0),i(t,new L(.068,.068,.04,12),Za(e.top,`#000000`,.18),0,-.355,0),i(t,new W(.066,12,10),e.skin,0,-.42,0,{sx:.82,sy:1.18,sz:.95}),i(t,new mt(.02,.04,3,6),e.skin,-r*.035,-.405,.04,{rx:.5,rz:r*.5}),this.body.add(t)}this.head.position.y=1.6,this.body.add(this.head),a(this.head,new W(.21,24,18),e.skin,0,0,0),this.face(e,i),this.hair(e,a);let c=e.extraColor??`#ffffff`;if(n.has(`apron`)){a(this.body,new Y(.36,.5,.03),c,0,.86,.225),a(this.body,new Y(.22,.2,.03),c,0,1.17,.215);for(let e of[1,-1])i(this.body,new Y(.022,.15,.016),c,e*.075,1.32,.18,{rx:-.55,rz:e*.35});i(this.body,new Y(.2,.1,.012),Za(c,`#000000`,.12),0,.82,.244)}if(n.has(`tie`)&&(a(this.body,new Y(.06,.3,.025),c,0,1.18,.232),i(this.body,new Y(.05,.045,.03),c,0,1.345,.205,{rx:-.35})),n.has(`backpack`)){a(this.body,new Y(.32,.4,.16),c,0,1.02,-.27);for(let e of[.11,-.11])i(this.body,new Y(.05,.42,.03),Za(c,`#000000`,.2),e,1.06,-.21)}if(n.has(`glasses`)){for(let e of[.075,-.075])a(this.head,new _e(.045,.009,6,16),`#30323a`,e,-.005,.207),i(this.head,new Y(.008,.008,.19),`#30323a`,Math.sign(e)*.1735,0,.1235,{ry:-Math.sign(e)*.49});a(this.head,new Y(.06,.012,.012),`#30323a`,0,0,.214)}if(n.has(`beard`)&&a(this.head,new W(.2,18,10,0,Math.PI*2,Math.PI*.55,Math.PI*.45),e.hair,0,.02,.025).scale.set(1,1,.95),n.has(`cap`)&&(a(this.head,new W(.225,20,10,0,Math.PI*2,0,Math.PI*.5),c,0,.03,0,-.12),a(this.head,new Y(.24,.02,.16),c,0,.07,.22)),n.has(`chefHat`)&&(a(this.head,new L(.17,.17,.2,18),`#ffffff`,0,.22,0),a(this.head,new W(.19,16,10),`#ffffff`,0,.36,0)),this.holdsTray){let e=new He;e.position.set(0,-.44,0),e.rotation.x=1.25,this.armR.add(e),a(e,new L(.2,.2,.02,20),`#c9ccd2`,0,0,.06),a(e,new L(.035,.03,.08,12),`#ffffff`,.05,.05,.06)}this.holdsCan&&(a(this.armL,new L(.075,.085,.17,14),`#5f9e7a`,0,-.52,.04),a(this.armL,new L(.014,.014,.2,8),`#5f9e7a`,0,-.5,.17,1)),this.mergeParts(t(Ga))}face(e,t){let n=this.head,r=Za(e.skin,`#e0675f`,.32);for(let i of[1,-1])t(n,new W(.03,14,10),qa,i*.074,-.004,.19,{ry:i*.37,sx:.85,sy:1.15,sz:.55}),t(n,new W(.0095,8,6),`#ffffff`,i*.074+.011,.009,.203),t(n,new Y(.064,.015,.018),e.hair,i*.077,.054,.187,{rx:-.28,ry:i*.38,rz:-i*.12}),t(n,new W(.034,12,8),r,i*.118,-.058,.158,{ry:i*.64,sy:.7,sz:.32}),e.hairStyle!==`long`&&t(n,new W(.054,12,8),e.skin,i*.204,-.018,-.004,{sx:.48,sz:.72});t(n,new W(.027,12,8),e.skin,0,-.04,.204,{sx:.82,sy:.95,sz:.95}),t(n,new _e(.034,.0095,6,14,Math.PI),Ja,0,-.084,.192,{rx:.4,rz:Math.PI})}mergeParts(e){let t=[];this.root.traverse(e=>{e instanceof $e||t.push(e)});for(let n of t){let t=n.children.filter(e=>e instanceof $e);if(!t.length)continue;let r=t.map(e=>{e.updateMatrix();let t=e.geometry.clone().applyMatrix4(e.matrix);for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&t.deleteAttribute(e);let n=new K(e.userData.color),r=t.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i[e*3]=n.r,i[e*3+1]=n.g,i[e*3+2]=n.b;return t.setAttribute(`color`,new at(i,3)),t.index?t:t.setIndex([...Array(r).keys()])}),i=Ft(r,!1);r.forEach(e=>e.dispose());for(let e of t)e.removeFromParent(),e.geometry.dispose();if(!i)continue;let a=new $e(i,e);a.castShadow=!0,a.receiveShadow=!0,n.add(a),this.geometries.push(i)}}hair(e,t){let n=this.head,r=()=>t(n,new W(.226,24,12,0,Math.PI*2,0,Math.PI*.52),e.hair,0,.012,-.012,-.38);switch(e.hairStyle){case`short`:r();break;case`long`:r(),t(n,new L(.2,.235,.42,20,1,!0,Math.PI*.3,Math.PI*1.4),e.hair,0,-.14,-.03);break;case`bun`:r(),t(n,new W(.095,14,10),e.hair,0,.17,-.15);break;case`ponytail`:r(),t(n,new mt(.055,.2,4,10),e.hair,0,-.06,-.25,.35);break;case`curly`:for(let r=0;r<9;r++){let i=r/9*Math.PI*2;t(n,new W(.085,10,8),e.hair,Math.sin(i)*.15,.13+r%2*.03,Math.cos(i)*.15-.03)}t(n,new W(.12,12,10),e.hair,0,.18,-.02);break;case`bald`:t(n,new W(.218,24,8,Math.PI*.75,Math.PI*1.5,Math.PI*.32,Math.PI*.22),e.hair,0,0,0)}}talk(e){this.talkLeft=Math.max(this.talkLeft,e)}gesture(e){this.gestureKind=e,this.gestureLeft=$a[e]}animate(e,t,n,r){let i=Xa(14,e),a=!this.sitting&&r>.2;this.walkBlend+=(+!!a-this.walkBlend)*Xa(10,e),this.phase+=n*4.3,this.talkLeft=Math.max(0,this.talkLeft-e),this.root.rotation.y=this.heading;let o=Math.sin(this.phase),s=this.walkBlend,c=(e,t,n)=>{e.rotation[t]+=(n-e.rotation[t])*i},l,u,d=0,f=0,p=0,m=0;if(this.sitting)c(this.legL.hip,`x`,-1.5),c(this.legR.hip,`x`,-1.5),c(this.legL.knee,`x`,1.45),c(this.legR.knee,`x`,1.45),l=u=-.55,this.body.position.y=-.02;else{let e=.62*s;c(this.legL.hip,`x`,o*e),c(this.legR.hip,`x`,-o*e),c(this.legL.knee,`x`,Math.max(0,o)*.8*s),c(this.legR.knee,`x`,Math.max(0,-o)*.8*s);let n=Math.sin(t*1.4)*.035*(1-s);l=-o*.5*s+n,u=this.holdsTray?-1.25:o*.5*s-n,this.body.position.y=Math.abs(Math.cos(this.phase))*.035*s}this.holdsCan&&(l=-.35+Math.sin(t*2)*.05);let h=1+Math.sin(t*2.1)*.008;this.body.scale.set(1,h,1),this.talkLeft>0&&(p=Math.sin(t*11)*.07,m=Math.sin(t*4.3)*.05,this.holdsTray||(f=-.15-Math.max(0,Math.sin(t*3.2))*.25)),this.thinking&&(p=-.1,m=.14),this.gestureLeft=Math.max(0,this.gestureLeft-e),this.gestureLeft===0&&(this.gestureKind=null);let g=this.holdsTray?`left`:`right`;switch(this.gestureKind){case`wave`:{let e=Math.sin(t*11)*.35;g===`right`?(u=0,f=-2.6+e):(l=0,d=2.6-e);break}case`nod`:p=Math.sin(t*9)*.2+.05;break;case`laugh`:p=-.22+Math.sin(t*22)*.05,d=.12+Math.sin(t*22)*.04,this.holdsTray||(f=-d);break;case`think`:g===`right`?(u=-2.1,f=.55):(l=-2.1,d=-.55),p=-.1,m=.12;break;case`shrug`:l=-.5,d=.45,this.holdsTray||(u=-.5,f=-.45),m=.15;break;case`point`:g===`right`?(u=-1.5,f=-.15):(l=-1.5,d=.15);break;case`give`:l=-1.15,this.holdsTray||(u=-1.15)}c(this.armL,`x`,l),c(this.armR,`x`,u),c(this.armL,`z`,d),c(this.armR,`z`,f),c(this.head,`x`,p),c(this.head,`z`,m),c(this.head,`y`,this.headTurn)}},to={sparrow:{body:`#8b6b4a`,head:`#6f5640`,wing:`#5e4630`,beak:`#3a332c`,size:.72,tail:1},pigeon:{body:`#9aa1ab`,head:`#7c8490`,wing:`#848b96`,beak:`#d8a24a`,size:1,tail:1},grackle:{body:`#262833`,head:`#2d3040`,wing:`#1c1d26`,beak:`#1a1a1a`,size:.95,tail:2.2}},no=0,ro=1,io=2,ao=3,oo=2,so=1.6;function co(e){let t=to[e],n=[[new W(.09,8,6),t.body,0,.11,0,.8,.75,1.15],[new W(.05,8,6),t.head,0,.19,.08,1,1,1],[new Xt(.015,.04,5).rotateX(Math.PI/2),t.beak,0,.185,.135,1,1,1],[new Y(.07,.015,.1*t.tail),t.wing,0,.12,-.1-.04*t.tail,1,1,1],[new Y(.11,.015,.12),t.wing,.075,.135,-.01,1,1,1],[new Y(.11,.015,.12),t.wing,-.075,.135,-.01,1,1,1]],r=new _t,i=n.map(([e,t,n,i,a,o,s,c])=>{r.compose(new I(n,i,a),new ze,new I(o,s,c)),e.applyMatrix4(r),e.attributes.uv&&e.deleteAttribute(`uv`);let l=new K(t),u=e.attributes.position.count,d=new Float32Array(u*3);for(let e=0;e<u;e++)d[e*3]=l.r,d[e*3+1]=l.g,d[e*3+2]=l.b;return e.setAttribute(`color`,new at(d,3)),e}),a=Ft(i,!1)??new ut;return i.forEach(e=>e.dispose()),a}var lo=class{def;canLand;mesh;birds=[];dummy=new Tt;size;limit;constructor(e,t,n,r){this.def=e,this.canLand=n;let i=co(e.kind);r.add(i),this.mesh=new Se(i,t(Ga),e.count),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(vt),r.add(this.mesh),this.size=to[e.kind].size,this.limit=e.count;for(let t=0;t<e.count;t++){let n=t%e.spots.length,r={state:no,spot:n,t:0,x:0,y:0,z:0,heading:Aa(-Math.PI,Math.PI),ax:0,az:0,bx:0,bz:0,hop:1,nextHop:Aa(.5,3),peck:Aa(0,4),phase:Aa(0,10)};this.pickPoint(r,n),r.x=r.bx,r.z=r.bz,this.birds.push(r)}this.dummy.rotation.order=`YXZ`,this.draw(0)}setLimit(e){this.limit=Math.max(0,Math.min(this.def.count,e)),this.mesh.count=this.limit}pickPoint(e,t){let n=this.def.spots[t];for(let t=0;t<4;t++){let t=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*n.r,i=n.at[0]+Math.sin(t)*r,a=n.at[1]+Math.cos(t)*r;if(this.canLand(i,a)){e.bx=i,e.bz=a;return}}e.bx=n.at[0],e.bz=n.at[1]}update(e,t,n,r){let i=this.def.fleeRadius,a=this.def.spots,o=0;for(let e=0;e<a.length&&e<30;e++)for(let t of this.birds){if(t.state!==no||t.spot!==e)continue;let a=!1;for(let e=0;e<r;e++)Math.hypot(n[e].x-t.x,n[e].z-t.z)<i&&(a=!0);if(a){o|=1<<e;break}}for(let t=0;t<this.birds.length;t++){let s=this.birds[t];if(s.t+=e,s.state===no){if(o&1<<s.spot){let e=1/0,t=0,i=1;for(let a=0;a<r;a++){let r=Math.hypot(s.x-n[a].x,s.z-n[a].z);r<e&&(e=r,t=(s.x-n[a].x)/(r||1),i=(s.z-n[a].z)/(r||1))}let a=Math.atan2(t,i)+Aa(-.6,.6);s.state=ro,s.t=0,s.ax=s.x,s.az=s.z,s.bx=s.x+Math.sin(a)*Aa(6,9),s.bz=s.z+Math.cos(a)*Aa(6,9),s.heading=a;continue}s.nextHop-=e,s.nextHop<=0&&s.hop>=1&&(s.ax=s.x,s.az=s.z,this.pickPoint(s,s.spot),s.heading=Math.atan2(s.bx-s.ax,s.bz-s.az),s.hop=0,s.nextHop=Aa(1,3.5)),s.hop<1?(s.hop=Math.min(1,s.hop+e/.28),s.x=s.ax+(s.bx-s.ax)*s.hop,s.z=s.az+(s.bz-s.az)*s.hop,s.y=Math.sin(s.hop*Math.PI)*.06):s.y=0}else if(s.state===ro){let e=Math.min(1,s.t/oo);s.x=s.ax+(s.bx-s.ax)*e,s.z=s.az+(s.bz-s.az)*e,s.y=Math.sin(e*Math.PI/2)*5,e>=1&&(s.state=io,s.t=-Aa(8,15))}else if(s.state===io){if(s.t>=0){let e=a.length>1?(s.spot+1+Math.floor(Math.random()*(a.length-1)))%a.length:s.spot,t=a[e],o=!1;for(let e=0;e<r;e++)Math.hypot(n[e].x-t.at[0],n[e].z-t.at[1])<i+t.r+.5&&(o=!0);if(o)s.t=-3;else{s.spot=e,this.pickPoint(s,e);let t=Aa(-Math.PI,Math.PI);s.ax=s.bx-Math.sin(t)*6,s.az=s.bz-Math.cos(t)*6,s.heading=t,s.state=ao,s.t=0}}}else{let e=Math.min(1,s.t/so);s.x=s.ax+(s.bx-s.ax)*e,s.z=s.az+(s.bz-s.az)*e,s.y=Math.cos(e*Math.PI/2)*4,e>=1&&(s.state=no,s.y=0,s.hop=1,s.nextHop=Aa(1,3))}}this.mesh.visible&&this.draw(t)}draw(e){let t=this.dummy;for(let n=0;n<this.limit;n++){let r=this.birds[n];t.position.set(r.x,r.y,r.z);let i=this.size;if(r.state===io&&(i=0),t.rotation.set(0,r.heading,0),r.state===no&&r.hop>=1){let n=Math.sin(e*1.3+r.phase);t.rotation.x=n>.75?(n-.75)*2.4:0}t.scale.set(i,i,i),(r.state===ro||r.state===ao)&&(t.scale.x=i*(1+.55*Math.sin(e*32+r.phase))),t.updateMatrix(),this.mesh.setMatrixAt(n,t.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}},uo=Math.cos(Math.PI/6),fo=1.4,po=.6,mo=.35,ho=.75,go=.6,_o=.8,vo=.65,yo=.9,bo=8,xo=3;function So(e,t,n,r){let i=new _t,a=new V,o=new K,s=t.map(([e,t,n,r,s,c=0,l=0])=>{e.applyMatrix4(i.makeRotationFromEuler(a.set(c,0,l)).setPosition(n,r,s));for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&e.deleteAttribute(t);o.set(t);let u=e.attributes.position.count,d=new Float32Array(u*3);for(let e=0;e<u;e++)d[e*3]=o.r,d[e*3+1]=o.g,d[e*3+2]=o.b;return e.setAttribute(`color`,new at(d,3)),e.index?e:e.setIndex([...Array(u).keys()])}),c=s.length===1?s[0]:Ft(s,!1);if(c!==s[0]&&s.forEach(e=>e.dispose()),!c)return null;let l=new $e(c,n(Ga));return l.receiveShadow=!0,e.add(l),r.add(c),l}function Co(e,t,n,r){switch(t){case`bag`:So(e,[[new Y(.1,.3,.26),`#8a5a35`,-.36,.72,.02],[new _e(.07,.012,4,10,Math.PI),`#5f3e25`,-.36,.87,.02]],n,r);break;case`basket`:So(e,[[new L(.16,.12,.18,10),`#c9a66b`,.38,.66,.06],[new _e(.13,.012,4,12,Math.PI),`#a5844f`,.38,.75,.06]],n,r);break;case`pot`:So(e,[[new L(.19,.17,.34,12),`#b8bcc2`,0,.92,.36],[new L(.2,.2,.03,12),`#9aa0a8`,0,1.105,.36]],n,r);break;case`books`:So(e,[[new Y(.07,.3,.22),`#3f6fb0`,.35,.86,.06,0,.12],[new Y(.05,.28,.2),`#c9553d`,.3,.86,.06,0,.12]],n,r);break;case`ball`:So(e,[[new W(.11,10,8),`#f7f6f2`,.37,.8,.1]],n,r);break;case`suitcase`:{let t=So(e,[[new Y(.34,.5,.2),`#3d5a80`,0,.3,0],[new L(.012,.012,.42,6),`#2d3038`,0,.76,0]],n,r);t?.position.set(-.38,0,-.42),t?.rotation.set(-.35,0,0);break}case`box`:So(e,[[new Y(.36,.26,.3),`#c9a06b`,0,.98,.33]],n,r)}}var wo=class{def;route;id;char;offstage;speed;x=0;z=0;heading=0;speedNow=0;moved=0;shown=!0;shed=!1;talking=!1;holdLeft=0;avoiding=!1;yielded=!1;crossWait=!1;s;dir;lat=0;latGoal=0;parity=1;pauseLeft=0;endLeft=0;fadeLeft=0;resumeLeft=0;blocked=0;backTo=-1;yieldLeft=0;seek=0;lastStopS=-1;behind=0;avoidSide=0;come={x:0,z:0};comeDist=0;comeLeft=0;p={x:0,z:0};t={x:0,z:0};constructor(e,t,n,r){this.def=e,this.route=t,this.id=e.id,this.offstage=t.offstage,this.speed=e.speed,this.char=new eo(e.look,n),this.char.root.scale.setScalar(e.scale??1),e.carry&&Co(this.char.root,e.carry,n,r),this.s=t.line.norm(e.start*t.line.length),this.dir=e.dir??1,this.place(!0),this.route.line.tangent(this.s,this.t),this.heading=Math.atan2(this.t.x*this.dir,this.t.z*this.dir),this.char.heading=this.heading,this.char.root.rotation.y=this.heading,this.char.root.position.set(this.x,0,this.z)}setParity(e){this.parity=e}get resting(){return this.talking||this.holdLeft>0}get crossing(){let e=this.route.cross;return!!e&&this.s>e[0]+.05&&this.s<e[1]-.05}get onCrossing(){let e=this.route.cross;return!!e&&this.s>=e[0]-.05&&this.s<=e[1]+.05}hold(e){this.comeBack(),this.holdLeft<=0&&!this.talking&&(this.seek=0),this.holdLeft=Math.max(this.holdLeft,e)}get coming(){return this.comeLeft>0}wayTo(e,t,n){let r=this.route.line,i=this.dir===1?-1:1;for(let a=1;a*.5<=r.length;a++)for(let o of[this.dir,i]){let i=this.s+o*a*.5;if(!(!r.loop&&(i<0||i>r.length))&&(r.at(i,this.p),Math.hypot(this.p.x-e,this.p.z-t)<=n))return o*a*.5}return 1/0}comeTo(e,t,n,r){this.comeBack(),this.holdLeft=this.pauseLeft=this.endLeft=0,this.dir=r>0?1:-1,this.come.x=e,this.come.z=t,this.comeDist=n,this.comeLeft=Math.abs(r)/this.speed+5}beginTalk(){this.comeBack(),!this.talking&&this.holdLeft<=0&&(this.seek=0),this.talking=!0,this.comeLeft=0}stopComing(){this.comeLeft=0}comeBack(){this.shed=!1,this.shown||(this.fadeLeft=0)}endTalk(){this.talking=!1,this.holdLeft=0,this.resumeLeft=.8}place(e,t=0){let n=this.route.line;n.at(this.s,this.p),n.tangent(this.s,this.t);let r=this.p.x+this.t.z*this.lat,i=this.p.z-this.t.x*this.lat;if(e)this.x=r,this.z=i;else{let e=ka(12,t);this.x+=(r-this.x)*e,this.z+=(i-this.z)*e}}latFree(e,t,n){if(this.offstage)return!0;let r=this.route.line;return r.at(e,this.p),r.tangent(e,this.t),n.isFree(this.p.x+this.t.z*t,this.p.z-this.t.x*t)}passLat(e,t,n){return ja(t>0?Math.max(n,e+ho):Math.min(n,e-ho),-.8,_o)}canPass(e,t,n,r,i){let a=this.passLat(e,t,n);return Math.abs(e-a)>=go&&(r||this.latFree(this.s,a,i))}passSide(e,t,n,r){let i=e-this.lat>0?-1:1;if(this.canPass(e,i,t,n,r))return i;let a=i===1?-1:1;return this.canPass(e,a,t,n,r)?a:i}nearPlayer(e,t){let n=this.route.line;return n.at(e,this.p),n.tangent(e,this.t),Math.hypot(this.p.x+this.t.z*this.lat-t.px,this.p.z-this.t.x*this.lat-t.pz)<yo}spotTaken(e,t){this.route.line.at(e,this.p);for(let e of t.walkers)if(e!==this&&e.shown&&Math.hypot(e.x-this.p.x,e.z-this.p.z)<yo)return!0;return!1}atEnd(e,t){let n=this.route.ends[e];this.dir=this.dir===1?-1:1,this.shed||n===`fade`?(this.shown=!1,this.fadeLeft=this.shed?1:Aa(4,10),this.lat=this.latGoal=0,this.avoidSide=0):(this.offstage||t.mask.canStop(this.x,this.z))&&Math.hypot(t.px-this.x,t.pz-this.z)>yo&&!this.spotTaken(this.s,t)&&(this.endLeft=Aa(1,2))}vanish(){this.shown=!1,this.fadeLeft=Math.max(this.fadeLeft,1),this.avoidSide=0}update(e,t,n){if(this.moved=0,this.speedNow=0,this.avoiding=!1,!this.shown){if(this.fadeLeft-=e,this.fadeLeft>0||this.shed){this.fadeLeft<=0&&(this.fadeLeft=1);return}if(!this.resting&&this.spotTaken(this.s,t)){this.fadeLeft=.5;return}this.shown=!0,this.place(!0)}let r=this.route,i=r.line,{mask:a}=t;this.comeLeft>0&&(this.comeLeft-=e,Math.hypot(this.x-this.come.x,this.z-this.come.z)<=this.comeDist&&(this.comeLeft=0,this.hold(8))),this.holdLeft>0&&(this.holdLeft-=e),this.resumeLeft>0&&(this.resumeLeft-=e),this.pauseLeft>0&&(this.pauseLeft-=e),this.endLeft>0&&(this.endLeft-=e);let o=this.crossing,s=this.offstage||a.canStop(this.x,this.z);s&&!this.offstage&&(this.lastStopS=this.s);let c=this.endLeft>0||this.pauseLeft>0;this.crossWait&&(t.crossingClear()?this.crossWait=!1:c=!0),(this.talking||this.holdLeft>0||this.resumeLeft>0)&&(s||!o&&this.seek>=xo)&&(c=!0);let l=t.px-this.x,u=t.pz-this.z,d=Math.hypot(l,u);i.tangent(this.s,this.t);let f=this.t.x*this.dir,p=this.t.z*this.dir,m=Math.max(fo,this.speed*.75),h=!this.offstage&&d<m&&d>.001&&(l*f+u*p)/d>uo,g=l*f+u*p;this.avoidSide&&(this.offstage||d>m+.3||g<-.7)&&(this.avoidSide=0),this.yieldLeft>0&&(this.yieldLeft-=e,h||d<1.2?c=!0:this.yieldLeft=0);let _=c?0:this.speed,v=0;if(!c){let e=i.piece(this.s);for(let n of t.walkers)if(n!==this&&n.shown&&n.route===r&&i.piece(n.s)===e){v=this.parity*mo;break}}let y=v;if(this.backTo>=0){let t=this.backTo>this.s?1:-1,n=Math.min(Math.abs(this.backTo-this.s),this.speed*.8*e);this.s=i.norm(this.s+t*n),Math.abs(this.backTo-this.s)<.02&&(this.backTo=-1,this.yieldLeft=6),f=-f,p=-p,_=0,this.speedNow=this.speed*.8}else if(c)this.avoidSide&&(y=this.latGoal),this.blocked=0;else if(h||this.avoidSide){this.avoiding=!0,i.at(this.s,this.p);let n=(t.px-this.p.x)*this.t.z-(t.pz-this.p.z)*this.t.x;this.avoidSide||=this.passSide(n,v,o,t.nav);let r=this.passLat(n,this.avoidSide,v);g<=0?(y=r,this.blocked=0):this.canPass(n,this.avoidSide,v,o,t.nav)?(y=r,this.blocked=0,_*=ja(d-.4,.35,1),Math.abs(n-this.lat)<go&&(_*=ja((g-vo)/.5,0,1))):(_=0,y=this.lat,this.blocked+=e,this.blocked>1.2&&(this.blocked=0,this.avoidSide=0,a.isNarrow(this.x,this.z)&&this.lastStopS>=0?(this.backTo=this.lastStopS,this.yielded=!0):this.dir=this.dir===1?-1:1))}else this.blocked=0;if(_>0){let n=this.behind>1,r=!1;for(let i of t.walkers){if(i===this||!i.shown)continue;let a=i.x-this.x,s=i.z-this.z,c=Math.hypot(a,s);if(n&&i.speedNow<.05){if(c>yo||c>.001&&(a*f+s*p)/c<-.3)continue}else if(c>.7||c<.001||(a*f+s*p)/c<.7)continue;if(!(Math.cos(i.heading-this.heading)<0)){if(i.speedNow<.05){r=!0,this.behind+=e;let n=(a*p-s*f)*this.dir,i=Math.abs(n)<.05?this.parity:n>0?-1:1;this.behind>1&&!this.avoidSide&&(this.latFree(this.s,i*po,t.nav)||o)?(y=i*po,Math.abs(n)<.5&&a*f+s*p>0&&(_=0)):c<=.7&&(a*f+s*p)/c>=.7&&(_=0)}else _=Math.min(_,i.speedNow*.9)}}r?_===0&&this.behind>6&&!this.offstage&&!this.resting&&(this.behind=0,this.avoidSide=0,this.dir=this.dir===1?-1:1):this.behind=0}if(_>0){let n=i.length,a=this.s+this.dir*_*e;if(!this.talking&&this.holdLeft<=0&&this.resumeLeft<=0)for(let e of r.pauses){let r=this.crossed(this.s,a,e.s,n);if(r!==null){this.avoidSide||this.nearPlayer(r,t)||this.spotTaken(r,t)||(a=r,this.pauseLeft=Aa(e.secs[0],e.secs[1]));break}}let o=r.cross;if(o&&!this.offstage&&(this.dir===1&&this.s<=o[0]+.05&&a>=o[0]&&(this.s<o[0]-1e-6||a>this.s&&!t.crossingClear())?(a=Math.max(this.s,o[0]),this.crossWait=!0):this.dir===-1&&this.s>=o[1]-.05&&a<=o[1]&&(this.s>o[1]+1e-6||a<this.s&&!t.crossingClear())&&(a=Math.min(this.s,o[1]),this.crossWait=!0)),!i.loop&&a>=n?(this.s=n,this.atEnd(1,t)):!i.loop&&a<=0?(this.s=0,this.atEnd(0,t)):this.s=i.norm(a),(this.talking||this.holdLeft>0||this.resumeLeft>0)&&(this.seek+=_*e),this.speedNow=_,!this.shown)return}y!==0&&!this.latFree(this.s,y,t.nav)&&(y=this.avoidSide&&this.latFree(this.s,this.lat,t.nav)?this.lat:0),this.latGoal=y;let b=1.2*e;this.lat+=ja(this.latGoal-this.lat,-b,b);let x=this.x,S=this.z;this.place(!1,e),this.moved=Math.hypot(this.x-x,this.z-S);let C=Math.atan2(f,p);(this.talking||this.holdLeft>0||this.yieldLeft>0)&&this.speedNow<.05&&(this.talking||d<bo)&&(C=Math.atan2(l,u)),this.heading+=Oa(C-this.heading)*ka(this.talking?6:8,e);let w=this.char.root;if(w.position.set(this.x,0,this.z),n){let n=this.talking?0:d<4&&this.speedNow<.05?Oa(Math.atan2(l,u)-this.heading):0;this.char.headTurn=Math.abs(n)<1.9?ja(n,-1,1):0,this.char.heading=this.heading,this.char.animate(e,t.time,this.moved,this.speedNow)}else w.rotation.y=this.heading}crossed(e,t,n,r){let i=this.route.line.loop;for(let a=i?-1:0;a<=+!!i;a++){let i=n+a*r;if(t>e?e+1e-6<i&&i<=t:t<=i&&i<e-1e-6)return i}return null}},To=class{def;id;char;offstage;x;z;heading;talking=!1;partner=null;lead=!1;next;look=0;lookNext=0;turn=0;broom=null;yoyo=null;string=null;hand={x:-.29,y:.88,z:.08};constructor(e,t,n){this.def=e,this.id=e.id,this.offstage=!!e.offstage,this.x=e.at[0],this.z=e.at[1],this.heading=e.facing;let r=e.look.extras??[],i=e.activity===`water`&&!r.includes(`waterCan`)?{...e.look,extras:[...r,`waterCan`]}:e.look,a=this.char=new eo(i,t);a.sitting=e.pose===`sit`,a.heading=e.facing,a.root.position.set(this.x,0,this.z),a.root.rotation.y=e.facing,a.root.scale.setScalar(e.scale??1),e.activity===`water`&&(a.root.rotation.order=`YXZ`);let o=a.root,s=a.sitting;switch(s&&(this.hand={x:-.29,y:.9,z:.24}),e.activity){case`sweep`:{let e=So(o,[[new L(.016,.016,1.15,6),`#b48c63`,0,.6,0,-.38],[new Y(.32,.1,.07),`#d9c27a`,0,.05,.21]],t,n);e?.position.set(-.12,0,.42),this.broom=e;break}case`read`:So(o,[[new Y(.22,.28,.035),`#3f6fb0`,0,s?.92:1.06,s?.34:.3,-.5]],t,n);break;case`yoyo`:this.yoyo=So(o,[[new L(.045,.045,.03,12),`#d9533c`,0,0,0,0,Math.PI/2]],t,n),this.yoyo?.position.set(this.hand.x,this.hand.y-.2,this.hand.z),this.string=So(o,[[new L(.004,.004,1,4),`#f0f0f0`,0,0,0]],t,n),this.string?.position.set(this.hand.x,this.hand.y-.1,this.hand.z)}this.next=Aa(2,6)}beginTalk(){this.talking=!0}endTalk(){this.talking=!1}update(e,t,n){let r=this.char,i=t.time,a=t.px-this.x,o=t.pz-this.z,s=Math.hypot(a,o),c=Math.atan2(a,o);this.next-=e;let l=this.def.activity;if(this.next<=0&&!this.talking&&(l===`read`?(r.gesture(`think`),this.next=Aa(8,12)):l===`chess`?(r.gesture(`think`),this.next=Aa(6,10)):l===`sell`?(s<6&&r.gesture(`wave`),this.next=Aa(8,12)):l===`chat`?((this.lead||!this.partner)&&((this.turn%2==0||!this.partner||this.partner.talking?this:this.partner).char.talk(2),this.turn++),this.next=Aa(3,5)):this.next=Aa(4,8)),!n)return;if(this.broom&&(this.broom.rotation.y=this.talking?0:Math.sin(i*2.4+this.x)*.17),l===`water`&&(r.root.rotation.x=this.talking?0:Math.sin(i*1.1+this.z)*.04),this.yoyo&&this.string){let e=this.talking?.12:.08+Math.abs(Math.sin(i*2.8))*.3;this.yoyo.position.y=this.hand.y-e,this.string.position.y=this.hand.y-e/2,this.string.scale.y=e}this.talking&&!r.sitting?this.heading+=Oa(c-this.heading)*ka(5,e):r.sitting||(this.heading+=Oa(this.def.facing-this.heading)*ka(3,e));let u=0,d=Oa(c-this.heading);(this.talking||s<4)&&Math.abs(d)<1.9?u=ja(d,-1,1):l===`wait`&&(this.lookNext-=e,this.lookNext<=0&&(this.look=Aa(-.9,.9),this.lookNext=Aa(3,6)),u=this.look),r.headTurn=u,r.heading=this.heading,r.animate(e,i+this.x,0,0)}},Eo={spanish:{passing:[{text:`Buenas.`,en:`Hi there.`},{text:`Hola.`,en:`Hello.`}],excuse:[{text:`Con permiso.`,en:`Excuse me.`},{text:`Perdón.`,en:`Sorry.`}],bye:[{text:`¡Nos vemos!`,en:`See you!`},{text:`¡Que te vaya bien!`,en:`Take care!`}],yield:[{text:`¡Adelante!`,en:`Go ahead!`},{text:`Pásale.`,en:`Go on through.`}]},chinese:{passing:[{text:`你好。`,pinyin:`Nǐ hǎo.`,en:`Hello.`}],excuse:[{text:`不好意思，借过。`,pinyin:`Bù hǎoyìsi, jièguò.`,en:`Sorry, coming through.`},{text:`劳驾。`,pinyin:`Láojià.`,en:`Excuse me.`}],bye:[{text:`再见！`,pinyin:`Zàijiàn!`,en:`Bye!`},{text:`回头见！`,pinyin:`Huítóu jiàn!`,en:`See you later!`}],yield:[{text:`您先请。`,pinyin:`Nín xiān qǐng.`,en:`After you.`},{text:`你先过吧。`,pinyin:`Nǐ xiān guò ba.`,en:`You go first.`}]}},Do=class{bounds;cell;cols;rows;blocked;constructor(e,t,n,r){this.bounds=e,this.cell=t,this.cols=Math.ceil((e.maxX-e.minX)/t),this.rows=Math.ceil((e.maxZ-e.minZ)/t),this.blocked=new Uint8Array(this.cols*this.rows);for(let i=0;i<this.rows;i++)for(let a=0;a<this.cols;a++){let o=e.minX+(a+.5)*t,s=e.minZ+(i+.5)*t;(o-e.minX<r||e.maxX-o<r||s-e.minZ<r||e.maxZ-s<r||n.some(e=>Oo(e,o,s)<r))&&(this.blocked[i*this.cols+a]=1)}}col(e){return Math.floor((e-this.bounds.minX)/this.cell)}row(e){return Math.floor((e-this.bounds.minZ)/this.cell)}inside(e,t){return e>=0&&t>=0&&e<this.cols&&t<this.rows}free(e,t){return this.inside(e,t)&&this.blocked[t*this.cols+e]===0}center(e){let t=e%this.cols,n=(e-t)/this.cols;return{x:this.bounds.minX+(t+.5)*this.cell,z:this.bounds.minZ+(n+.5)*this.cell}}isFree(e,t){return this.free(this.col(e),this.row(t))}nearestFree(e,t,n=4){let r=this.col(e),i=this.row(t);if(this.free(r,i))return{x:e,z:t};let a=Math.ceil(n/this.cell);for(let n=1;n<=a;n++){let a=null;for(let o=-n;o<=n;o++)for(let s=-n;s<=n;s++){if(Math.max(Math.abs(o),Math.abs(s))!==n||!this.free(r+s,i+o))continue;let c=this.center((i+o)*this.cols+(r+s)),l=(c.x-e)**2+(c.z-t)**2;(!a||l<a.d)&&(a={...c,d:l})}if(a)return{x:a.x,z:a.z}}return null}clearLine(e,t,n,r){let i=Math.hypot(n-e,r-t),a=Math.max(1,Math.ceil(i/(this.cell*.5)));for(let i=0;i<=a;i++){let o=i/a;if(!this.isFree(e+(n-e)*o,t+(r-t)*o))return!1}return!0}findPath(e,t,n,r){let i=this.nearestFree(e,t,1.5),a=this.nearestFree(n,r,3);if(!i||!a)return null;if(this.clearLine(e,t,a.x,a.z))return[a];let o=this.cols,s=o*this.rows,c=this.row(i.z)*o+this.col(i.x),l=this.row(a.z)*o+this.col(a.x);if(c===l)return[a];let u=new Float32Array(s).fill(1/0),d=new Int32Array(s).fill(-1),f=new Uint8Array(s),p=new Ao,m=l%o,h=(l-m)/o,g=e=>{let t=e%o,n=(e-t)/o,r=Math.abs(t-m),i=Math.abs(n-h);return r+i+(Math.SQRT2-2)*Math.min(r,i)};u[c]=0,p.push(c,g(c));let _=!1;for(;p.size;){let e=p.pop();if(e===l){_=!0;break}if(f[e])continue;f[e]=1;let t=e%o,n=(e-t)/o;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){if(!r&&!i)continue;let a=t+i,s=n+r;if(!this.free(a,s)||r&&i&&(!this.free(t+i,n)||!this.free(t,n+r)))continue;let c=s*o+a;if(f[c])continue;let l=u[e]+(r&&i?Math.SQRT2:1);l<u[c]&&(u[c]=l,d[c]=e,p.push(c,l+g(c)))}}if(!_)return null;let v=[];for(let e=l;e!==-1&&e!==c;e=d[e])v.push(this.center(e));v.reverse(),v[v.length-1]=a;let y=[],b=e,x=t,S=0;for(;S<v.length;){let e=v.length-1;for(;e>S&&!this.clearLine(b,x,v[e].x,v[e].z);)e--;y.push(v[e]),b=v[e].x,x=v[e].z,S=e+1}return y}};function Oo(e,t,n){if(e.kind===`circle`)return Math.max(0,Math.hypot(t-e.x,n-e.z)-e.r);let r=Math.max(e.minX-t,0,t-e.maxX),i=Math.max(e.minZ-n,0,n-e.maxZ);return Math.hypot(r,i)}function ko(e,t,n,r){if(e.kind===`circle`){let i=t-e.x,a=n-e.z,o=Math.hypot(i,a),s=e.r+r;return o>=s?{x:t,z:n}:o<1e-6?{x:e.x+s,z:n}:{x:e.x+i/o*s,z:e.z+a/o*s}}let i=Math.max(e.minX,Math.min(t,e.maxX)),a=Math.max(e.minZ,Math.min(n,e.maxZ)),o=t-i,s=n-a,c=Math.hypot(o,s);if(c>=r)return{x:t,z:n};if(c>1e-6)return{x:i+o/c*r,z:a+s/c*r};let l=[{d:t-e.minX,x:e.minX-r,z:n},{d:e.maxX-t,x:e.maxX+r,z:n},{d:n-e.minZ,x:t,z:e.minZ-r},{d:e.maxZ-n,x:t,z:e.maxZ+r}];return l.sort((e,t)=>e.d-t.d),{x:l[0].x,z:l[0].z}}var Ao=class{ids=[];keys=[];get size(){return this.ids.length}push(e,t){let n=this.ids,r=this.keys,i=n.length;for(n.push(e),r.push(t);i>0;){let e=i-1>>1;if(r[e]<=t)break;n[i]=n[e],r[i]=r[e],i=e}n[i]=e,r[i]=t}pop(){let e=this.ids,t=this.keys,n=e[0],r=e.pop(),i=t.pop();if(e.length){let n=0,a=e.length;for(;;){let r=2*n+1;if(r>=a)break;let o=r+1,s=o<a&&t[o]<t[r]?o:r;if(t[s]>=i)break;e[n]=e[s],t[n]=t[s],n=s}e[n]=r,t[n]=i}return n}},jo={car:{L:4.1,W:1.8},taxi:{L:4.1,W:1.8},bus:{L:10.6,W:2.6}},Mo={people:10,pets:2,birds:8,vehicles:3},No=.25,Po=new Set([`bag`,`basket`,`pot`,`books`,`ball`,`suitcase`,`box`]),Fo=new Set([`house-front-sidewalk`,`house-back-lane`]),Io=new Set([`water`,`sweep`,`read`,`sell`,`chat`,`chess`,`wait`,`yoyo`]),Lo=new Set([`short`,`long`,`bun`,`ponytail`,`curly`,`bald`]),Ro=e=>typeof e==`number`&&Number.isFinite(e),zo=e=>Array.isArray(e)&&e.length>=2&&Ro(e[0])&&Ro(e[1]),Bo=e=>Array.isArray(e)&&e.length>=4&&e.every(Ro)&&e[0]<e[1]&&e[2]<e[3],Vo=e=>!!e&&typeof e.text==`string`&&typeof e.en==`string`,Ho=(e,t,n)=>Array.isArray(e)&&Ro(e[0])&&Ro(e[1])?[Math.max(t,Math.min(n,Math.min(e[0],e[1]))),Math.max(t,Math.min(n,Math.max(e[0],e[1])))]:null,Uo=(e,t,n,r)=>Ro(e)?Math.max(t,Math.min(n,e)):r;function Wo(e){let t=e.bounds,n=t.maxX-t.minX,r=t.maxZ-t.minZ;for(let t of[.2,.4,.25,.5,.1,.125,.15,.3,.6,.75,.8,1])if(Math.ceil(n/t)===e.nav.cols&&Math.ceil(r/t)===e.nav.rows)return t;return n/Math.max(1,e.nav.cols)}function Go(e){let t=e??{},n=e=>Array.isArray(e)?e.filter(Vo):[],r=[];for(let e of Array.isArray(t.chats)?t.chats:[]){if(!e||!Vo(e.open))continue;let t=(Array.isArray(e.replies)?e.replies:[]).filter(e=>e&&Vo(e.say)&&Vo(e.answer)).slice(0,3);t.length&&r.push({...e,replies:t})}return{formal:!!t.formal,chats:r,passing:n(t.passing),excuse:n(t.excuse),bye:n(t.bye),call:n(t.call)}}function Ko(e){let t=e;return!!t&&[`skin`,`hair`,`top`,`bottom`].every(e=>typeof t[e]==`string`)&&Lo.has(t.hairStyle)}function qo(){return{walkers:[],idlers:[],pets:[],flock:null,vehicles:[]}}function Jo(e,t){let n=[],r=0,i=e=>{r++,n.push(`dropped ${e}`)},a=e=>n.push(e),o=Wo(t),{nav:s,bounds:c}=t,l=t.colliders,u=(Array.isArray(e?.keepClear)?e.keepClear:[]).filter(e=>e&&Bo(e.rect)),d=e?.roads??null,f=d&&Bo(d.rect)?d.rect:null,p=new za(c,o,s,t.npcs,t.things,f,u),m={mask:p,routes:new Map,zones:[],keepClear:u,decor:[],roads:null,lanes:new Map,cast:qo(),report:n,dropped:0,warnings:[]};try{let n=Math.max(.6,o+.4),r=(e,t)=>e>c.minX+n&&e<c.maxX-n&&t>c.minZ+n&&t<c.maxZ-n,u=(e,t,n,r=l)=>r.every(r=>Oo(r,e,t)>=n),h=(e,t)=>s.isFree(e,t)||!r(e,t)&&u(e,t,.3),g={x:0,z:0};for(let t of Array.isArray(e?.routes)?e.routes:[])try{if(!t||typeof t.id!=`string`)continue;let e=(Array.isArray(t.points)?t.points:[]).filter(zo);if(e.length<2){i(`route ${t.id}: fewer than 2 points`);continue}let n=new Ma(e,!!t.loop);if(n.length<.5){i(`route ${t.id}: too short`);continue}let r=-1;for(let e=0;e<=n.length+1e-6;e+=No)if(n.at(e,g),!h(g.x,g.z)){r=e;break}if(r>=0){n.at(r,g),i(`route ${t.id}: blocked at (${g.x.toFixed(2)}, ${g.z.toFixed(2)})`);continue}let a=!!t.offstage,o=[t.ends?.[0]===`fade`?`fade`:`turn`,t.ends?.[1]===`fade`?`fade`:`turn`],s=null;if(t.cross){let{from:r,to:a}=t.cross,o=e.length;if(!Number.isInteger(r)||!Number.isInteger(a)||r<0||a<0||r>=o||a>=o||r===a){i(`route ${t.id}: bad crossing ${r}->${a}`);continue}let c=n.sAt(r),l=n.sAt(a);s=[Math.min(c,l),Math.max(c,l)]}let c=[];for(let e of Array.isArray(t.pauses)?t.pauses:[]){if(!e||!zo(e.at))continue;let r=Ho(e.secs,0,60);if(!r)continue;let o=n.nearestS(e.at[0],e.at[1]);n.at(o,g),!a&&!p.canStop(g.x,g.z)?i(`route ${t.id}: pause at (${e.at[0]}, ${e.at[1]}) is not a resting spot`):s&&o>s[0]&&o<s[1]?i(`route ${t.id}: pause inside the crossing`):c.push({s:o,secs:r})}m.routes.set(t.id,{id:t.id,line:n,offstage:a,ends:o,pauses:c,cross:s})}catch(e){i(`route ${t?.id}: ${String(e)}`)}for(let t of Array.isArray(e?.zones)?e.zones:[]){if(!t||typeof t.id!=`string`||!Bo(t.rect))continue;let e=0,[n,r,a,c]=t.rect;for(let t=a+o/2;t<c;t+=o)for(let i=n+o/2;i<r;i+=o)s.isFree(i,t)&&e++;e<4?i(`zone ${t.id}: only ${e} free cells`):m.zones.push({...t,actors:Array.isArray(t.actors)?t.actors:[],maxDist:Uo(t.maxDist,.5,30,5)})}m.decor=(Array.isArray(e?.decor)?e.decor:[]).filter(e=>Fo.has(e));let _=e?.cast?.[t.lang]??qo(),v=new Set(t.npcs.map(e=>e.id)),y=new Set(t.things.map(e=>e.id)),b=(e,t)=>typeof e!=`string`||!e?(i(`${t} with no id`),!1):v.has(e)?(i(`${t} ${e}: the id is already used`),!1):(v.add(e),!0),x=(e,t)=>Vo(e)?e:{text:t,en:t},S=[];for(let e of Array.isArray(_.walkers)?_.walkers:[]){if(!e||!b(e.id,`walker`))continue;if(!m.routes.has(e.route)){i(`walker ${e.id}: route ${e.route} is missing or was dropped`);continue}if(!Ko(e.look)){i(`walker ${e.id}: bad look`);continue}let t=typeof e.name==`string`?e.name:e.id;S.push({...e,name:t,label:x(e.label,t),scale:Uo(e.scale,.5,1.3,1),start:Uo(e.start,0,1,0),dir:e.dir===-1?-1:1,speed:Uo(e.speed,.2,4,1),gait:e.gait===`jog`?`jog`:`walk`,carry:e.carry&&Po.has(e.carry)?e.carry:void 0,talk:Go(e.talk)})}let C=[];for(let e of Array.isArray(_.idlers)?_.idlers:[]){if(!e||!b(e.id,`idler`))continue;if(!zo(e.at)||!Ko(e.look)||!Io.has(e.activity)){i(`idler ${e.id}: bad spot, look or activity`);continue}let t=[e.at[0],e.at[1]],n=!!e.offstage||!p.inside(t[0],t[1]),r=e.pose===`sit`?`sit`:`stand`;if(!n){if(r===`sit`){if(!l.some(e=>Oo(e,t[0],t[1])<=.5)){i(`idler ${e.id}: no seat within 0.5 m of (${t[0]}, ${t[1]})`);continue}}else if(!p.canStop(t[0],t[1])){let n=p.nearestStop(t[0],t[1],1);if(!n){i(`idler ${e.id}: (${t[0]}, ${t[1]}) is not a resting spot`);continue}a(`moved idler ${e.id} from (${t[0]}, ${t[1]}) to (${n.x.toFixed(2)}, ${n.z.toFixed(2)})`),t=[n.x,n.z]}}let o=typeof e.name==`string`?e.name:e.id;C.push({...e,name:o,label:x(e.label,o),at:t,pose:r,offstage:n,facing:Uo(e.facing,-10,10,0),scale:Uo(e.scale,.5,1.3,1),talk:Go(e.talk)})}for(;S.length+C.length>Mo.people;)i(`${(C.length?C.pop():S.pop()).id}: over the budget of ${Mo.people} people`);let w=[];for(let e of Array.isArray(_.pets)?_.pets:[]){if(!e||!b(e.id,`pet`))continue;if(y.has(e.id)){i(`pet ${e.id}: the id is a thing id`);continue}if(![`dog`,`cat`,`iguana`].includes(e.kind)||!zo(e.home)){i(`pet ${e.id}: bad kind or home`);continue}if(e.follow&&!S.some(t=>t.id===e.follow)){i(`pet ${e.id}: walker ${e.follow} is missing`);continue}let t=!!e.offstage||!p.inside(e.home[0],e.home[1]),n=t||!!e.onProp;if(!n&&!e.follow&&!p.canStop(e.home[0],e.home[1])){i(`pet ${e.id}: home (${e.home[0]}, ${e.home[1]}) is not a resting spot`);continue}let r=[];for(let t of Array.isArray(e.wander)?e.wander:[])t&&zo(t.at)&&(!n&&!p.canStop(t.at[0],t.at[1])?i(`pet ${e.id}: wander spot (${t.at[0]}, ${t.at[1]}) is not a resting spot`):r.push({at:[t.at[0],t.at[1]],r:Uo(t.r,0,3,.4)}));let a=typeof e.name==`string`?e.name:e.id;w.push({...e,name:a,label:x(e.label,a),color:typeof e.color==`string`?e.color:`#b08050`,homeY:Uo(e.homeY,0,5,0),facing:Uo(e.facing,-10,10,0),offstage:t,wander:r,talk:Go(e.talk)})}for(;w.length>Mo.pets;)i(`pet ${w.pop().id}: over the budget of ${Mo.pets} pets`);let T=null,E=_.flock;if(E&&typeof E.id==`string`){let e=[];for(let t of Array.isArray(E.spots)?E.spots:[]){if(!t||!zo(t.at))continue;let[n,r]=t.at;!s.isFree(n,r)||!u(n,r,.4)||p.at(n,r)&6?i(`flock spot (${n}, ${r}): blocked or too close to someone`):e.push({at:[n,r],r:Uo(t.r,.1,2,.5)})}let t=Math.round(Uo(E.count,0,Mo.birds,0));e.length&&t>0?T={...E,label:x(E.label,E.id),count:t,spots:e,fleeRadius:Uo(E.fleeRadius,.5,6,2.4)}:e.length===0&&i(`flock ${E.id}: no usable spots`)}let D=[];if(d&&f){let e=(Array.isArray(d.lanes)?d.lanes:[]).filter(e=>e&&typeof e.id==`string`&&Array.isArray(e.points)&&e.points.filter(zo).length>=2);for(let t of e)m.lanes.set(t.id,new Ma(t.points.filter(zo),!1));let n=(Array.isArray(d.stops)?d.stops:[]).filter(e=>e&&m.lanes.has(e.lane)&&zo(e.at)&&Ho(e.dwell,0,600)),r=Ho(d.crossing?.[t.lang],-1e4,1e4),a=Ho(d.crossingZ,-1e4,1e4);if(!r||!a)i(`roads: bad crossing`);else{m.roads={...d,rect:f,lanes:e,stops:n,crossing:{...d.crossing,[t.lang]:r},crossingZ:a,cruise:Uo(d.cruise,.5,20,5),spawnX:Uo(d.spawnX,-1e4,1e4,-50),despawnX:Uo(d.despawnX,-1e4,1e4,50)};let[o,s,c,u]=f,p=l.filter(e=>e.kind===`circle`?e.x+e.r>o-8&&e.x-e.r<s+8&&e.z+e.r>c-8&&e.z-e.r<u+8:e.maxX>o-8&&e.minX<s+8&&e.maxZ>c-8&&e.minZ<u+8),h=new Map;for(let e of Array.isArray(_.vehicles)?_.vehicles:[]){if(!e||typeof e.id!=`string`||!jo[e.kind]||!m.lanes.has(e.lane)){i(`vehicle ${e?.id}: bad kind or lane`);continue}if(D.some(t=>t.id===e.id)||e.talk&&v.has(e.id)){i(`vehicle ${e.id}: the id is already used`);continue}let{L:t,W:r}=jo[e.kind],a=`${e.lane}|${e.kind}`,o=h.get(a);if(o===void 0&&(o=Yo(m.lanes.get(e.lane),t,r,p),h.set(a,o)),o<.3){i(`vehicle ${e.id}: lane ${e.lane} passes ${o.toFixed(2)} m from the scene`);continue}let s=e.stop&&n.some(t=>t.id===e.stop)?e.stop:void 0,c=e.startAt===`stop`&&s?`stop`:Uo(e.startAt,0,1,0),l=Ho(e.gap,0,600)??[8,16],u=Vo(e.label)?e.label:{text:e.id,en:e.id};D.push({...e,stop:s,startAt:c,gap:l,speed:Uo(e.speed,.5,20,5),label:u,talk:e.talk?Go(e.talk):void 0}),e.talk&&v.add(e.id)}}}else d&&i(`roads: bad rect`);if(!m.roads){for(let e of Array.isArray(_.vehicles)?_.vehicles:[])i(`vehicle ${e?.id}: the scene has no usable road`);D=[]}for(;D.length>Mo.vehicles;)i(`vehicle ${D.pop().id}: over the budget of ${Mo.vehicles} vehicles`);m.cast={walkers:S,idlers:C,pets:w,flock:T,vehicles:D}}catch(e){i(`everything: ${String(e)}`),m.cast=qo()}return m.dropped=r,m}function Yo(e,t,n,r){let i={x:0,z:0},a={x:0,z:0},o=1/0,s=t/2,c=n/2;for(let l=0;l<=e.length+1e-6;l+=No){e.at(l+.32*t,i),e.at(l-.32*t,a);let u=(i.x+a.x)/2,d=(i.z+a.z)/2,f=Math.atan2(i.x-a.x,i.z-a.z),p=Math.sin(f),m=Math.cos(f),h=m,g=-p,_=Math.hypot(s,c)+.3,v=(e,t)=>{let n=(e-u)*h+(t-d)*g,r=(e-u)*p+(t-d)*m;return Math.hypot(Math.max(Math.abs(n)-c,0),Math.max(Math.abs(r)-s,0))};for(let e of r){if(e.kind===`circle`){if(Math.hypot(e.x-u,e.z-d)>_+e.r)continue;o=Math.min(o,v(e.x,e.z)-e.r);continue}if(e.maxX<u-_||e.minX>u+_||e.maxZ<d-_||e.minZ>d+_)continue;let r=e.maxX-e.minX,i=e.maxZ-e.minZ,a=Math.max(1,Math.ceil(r/No)),l=Math.max(1,Math.ceil(i/No));for(let t=0;t<=a;t++){let n=e.minX+r*t/a;o=Math.min(o,v(n,e.minZ),v(n,e.maxZ))}for(let t=0;t<=l;t++){let n=e.minZ+i*t/l;o=Math.min(o,v(e.minX,n),v(e.maxX,n))}let f=Math.ceil(t/No),y=Math.ceil(n/No);for(let n=0;n<=f;n++){let r=-s+t*n/f;for(let t of[-c,c])o=Math.min(o,Oo(e,u+h*t+p*r,d+g*t+m*r))}for(let t=0;t<=y;t++){let r=-c+n*t/y;for(let t of[-s,s])o=Math.min(o,Oo(e,u+h*r+p*t,d+g*r+m*t))}}}return o}var Xo=2.5,Zo=4,Qo=12,$o=2.5,es=1.2,ts={minX:-10,maxX:14,minZ:15.6,maxZ:17.2},ns=2,rs=6,is=90,as=12,os=.8,ss=.1,cs=3,ls=.2,us={bus:{L:10.6,W:2.6},car:{L:4.1,W:1.8},taxi:{L:4.1,W:1.8}},ds=class{xs=[];zs=[];cum=[];length;constructor(e){for(let t of e){if(!Array.isArray(t)||!Number.isFinite(t[0])||!Number.isFinite(t[1]))continue;let e=this.xs.length,n=e?Math.hypot(t[0]-this.xs[e-1],t[1]-this.zs[e-1]):0;e&&n<1e-6||(this.xs.push(t[0]),this.zs.push(t[1]),this.cum.push(e?this.cum[e-1]+n:0))}this.length=this.cum.length?this.cum[this.cum.length-1]:0}at(e,t){let n=this.xs.length;if(n<2)return t.x=this.xs[0]??0,t.z=this.zs[0]??0,t;let r=0;for(;r<n-2&&e>this.cum[r+1];)r++;let i=(e-this.cum[r])/(this.cum[r+1]-this.cum[r]);return t.x=this.xs[r]+(this.xs[r+1]-this.xs[r])*i,t.z=this.zs[r]+(this.zs[r+1]-this.zs[r])*i,t}sAtX(e){for(let t=0;t+1<this.xs.length;t++){let n=this.xs[t],r=this.xs[t+1];if(n!==r&&(e-n)*(e-r)<=0)return this.cum[t]+(e-n)/(r-n)*(this.cum[t+1]-this.cum[t])}return NaN}nearestS(e,t){let n=0,r=1/0;for(let i=0;i+1<this.xs.length;i++){let a=this.xs[i],o=this.zs[i],s=this.xs[i+1]-a,c=this.zs[i+1]-o,l=s*s+c*c,u=Math.min(1,Math.max(0,((e-a)*s+(t-o)*c)/l)),d=Math.hypot(a+s*u-e,o+c*u-t);d<r&&(r=d,n=this.cum[i]+u*(this.cum[i+1]-this.cum[i]))}return n}};function fs(e,t){return!e||!Number.isFinite(e[0])||!Number.isFinite(e[1])?t:e[0]+Math.random()*Math.max(0,e[1]-e[0])}function ps(e,t,n){let r=e.sAtX(t),i=e.sAtX(n);return!Number.isFinite(r)||!Number.isFinite(i)?null:[Math.min(r,i),Math.max(r,i)]}function ms(e,t,n){let r=new Rt(t);if(e.kind===`bus`)on(r,0,0,0,e.color),r.sign(r.t(rn.busFront),0,2.84,5.305,0,{w:1.4,h:.2,bg:`#2d3038`,fg:`#ffb43c`});else if(nn(r,0,0,0,e.color),e.kind===`taxi`){e.lowerColor&&r.box(r.root,0,.25,0,1.77,.3,4.02,e.lowerColor);let n=t===`chinese`;tn(r,0,0,0,r.t(rn.taxi),e.lightBg??(n?`#f7f6f2`:`#f2c94c`),e.lightFg??(n?`#c6351d`:`#1f2228`))}r.finalize();for(let e of r.disposables)n.add(e);return r.root}var hs=class{hitTargets=[];onCall=()=>{};vehicles=[];stops;cx0;cx1;cz0;cz1;hasCrossing;tope;crossBusy=!1;busyLeft=0;looking=null;live=[];disposed=!1;a={x:0,z:0};b={x:0,z:0};pushOut={x:0,z:0};exit={x:0,z:0};constructor(e,t,n,r,i){this.stops=e.stops??[];let a=e.crossing?.[n],o=e.crossingZ;this.hasCrossing=!!a&&!!o&&[a[0],a[1],o[0],o[1]].every(Number.isFinite),this.cx0=this.hasCrossing?Math.min(a[0],a[1]):0,this.cx1=this.hasCrossing?Math.max(a[0],a[1]):0,this.cz0=this.hasCrossing?Math.min(o[0],o[1]):0,this.cz1=this.hasCrossing?Math.max(o[0],o[1]):0;let s=e.tope;this.tope=s&&Number.isFinite(s.x)&&s.speed>0&&!(s.spanishOnly&&n!==`spanish`)?{x:s.x,speed:s.speed}:null;let c=e.cruise>0?e.cruise:5.5,l=new Map;for(let t of e.lanes??[])l.set(t.id,new ds(t.points??[]));let u=null,d=null;for(let a of t){let t=l.get(a.lane),o=us[a.kind];if(!t||t.length<1||!o){`${a.id}${a.lane}`;continue}let{L:s,W:f}=o,p=t.sAtX(e.spawnX),m=t.sAtX(e.despawnX);(!Number.isFinite(p)||!Number.isFinite(m)||m-p<s)&&(p=0,m=t.length);let h=a.stop?this.stops.find(e=>e.id===a.stop)??null:null;a.stop&&!h&&`${a.id}${a.stop}`;let g=h?t.nearestS(h.at[0],h.at[1]):NaN,_=NaN,v=[];if(this.hasCrossing){let e=ps(t,this.cx0,this.cx1);e&&(_=e[0]);let n=ps(t,this.cx0-s/2-.5,this.cx1+s/2+.5);n&&v.push(n)}for(let e of this.stops){let n=ps(t,e.at[0]-16,e.at[0]+us.bus.L/2+s/2+.5);n&&v.push(n)}let y=this.tope?ps(t,this.tope.x-3,this.tope.x+3):null,b=ms(a,n,i);r.add(b);let x=null;a.kind===`taxi`&&a.talk&&(u&&d||(u=new Y(f+.1,1.6,s+.1),d=new At({visible:!1}),i.add(u),i.add(d)),x=new $e(u,d),x.position.y=.8,x.userData.target={kind:`passer`,id:a.id},b.add(x),this.hitTargets.push(x));let S={def:a,index:this.vehicles.length,lane:t,L:s,W:f,maxV:Math.min(c,a.speed>0?a.speed:c),group:b,hit:x,s:p,v:0,x:0,z:0,hx:0,hz:1,mode:`drive`,timer:0,dwelt:0,hold:0,stop:h,stopS:g,served:!(g>p),atStop:!1,pullS:NaN,pullCall:!1,called:!1,s0:p,s1:m,crossS:_,boxS:NaN,topeA:y?y[0]:NaN,topeB:y?y[1]:NaN,noStop:v,fp:{x:0,z:0,heading:0,L:s,W:f}};if(Number.isFinite(_)){for(let e=p;e<=_+1;e+=.05)if(this.place(S,e),this.onCrossing(S)){S.boxS=e;break}}if(a.startAt===`stop`&&h&&Number.isFinite(g))S.s=g,S.mode=`dwell`,S.atStop=!0,S.timer=fs(h.dwell,10);else{let e=typeof a.startAt==`number`&&Number.isFinite(a.startAt)?Math.min(1,Math.max(0,a.startAt)):0;S.s=p+e*(m-p),S.v=S.maxV,S.served=!(g>S.s)}this.pose(S);for(let e of this.vehicles)if(e.mode!==`gone`&&this.overlaps(S,e,$o)){this.vanish(S);break}this.vehicles.push(S)}this.collect()}update(e,t,n){if(this.disposed||(e=Math.min(Math.max(e,0),.1),e===0))return;let r=null,i=!1;for(let e=0;e<t.length;e++){let n=t[e];n.isPlayer&&(r=n),this.hasCrossing&&(n.waiting||n.x>=this.cx0&&n.x<=this.cx1&&n.z>=this.cz0&&n.z<=this.cz1)&&(i=!0)}this.busyLeft=i?os:Math.max(0,this.busyLeft-e),this.crossBusy=i||this.busyLeft>0;for(let i of this.vehicles)i.hold=Math.max(0,i.hold-e),i.mode===`gone`?this.updateGone(i,e):i.mode===`dwell`?this.updateDwell(i,e,t,r):this.updateDrive(i,e,t,r,n);this.collect()}updateGone(e,t){if(e.timer-=t,e.timer>0)return;let n=e.lane.at(e.s0,this.a);for(let t of this.vehicles)if(t!==e&&t.mode!==`gone`&&Math.hypot(t.x-n.x,t.z-n.z)<as)return;e.s=e.s0,e.v=e.maxV,e.mode=`drive`,e.served=!(e.stopS>e.s0),e.atStop=!1,e.called=!1,e.pullS=NaN,e.hold=0,e.group.visible=!0,e.hit?.layers.set(0),this.pose(e)}updateDwell(e,t,n,r){e.v=0,e.dwelt+=t;let i=e.hold>0;e.atStop&&e.stop&&(this.looking!==null&&this.looking===e.stop.thing||r&&e.dwelt<is&&Math.hypot(r.x-e.stop.at[0],r.z-e.stop.at[1])<=e.stop.holdNear)&&(i=!0),i||(e.timer-=t),i||e.timer>0||e.atStop&&!this.pullOutClear(e)||this.boxedIn(e,n)||(e.atStop&&(e.served=!0),e.atStop=!1,e.pullS=NaN,e.mode=`drive`)}updateDrive(e,t,n,r,i){let a=e.L/2,o=e.s+a;if(e.def.kind===`taxi`&&!e.called&&!Number.isFinite(e.pullS)&&r&&i>=ns&&r.x>=ts.minX&&r.x<=ts.maxX&&r.z>=ts.minZ&&r.z<=ts.maxZ){let t=e.lane.nearestS(r.x,r.z);if(t-e.s>6){let n=this.allowedStop(e,t,e.s+e.v*e.v/8+.5);Number.isFinite(n)&&Math.abs(n-t)<=8&&(e.pullS=n,e.pullCall=!0)}}let s=e.maxV,c=1/0,l=1/0;if(!e.served&&!(e.s<=e.stopS+.5)&&(e.served=!0),!e.served){let t=Math.max(0,e.stopS-e.s);c=Math.min(c,t),l=Math.min(l,t)}if(Number.isFinite(e.pullS)){let t=Math.max(0,e.pullS-e.s);c=Math.min(c,t),l=Math.min(l,t)}if(this.crossBusy&&Number.isFinite(e.crossS)&&e.s<e.boxS&&!this.onCrossing(e)){let t=Math.max(0,e.boxS-ss-e.s);(e.v<1.5||e.v*e.v<=24*t)&&(c=Math.min(c,Math.max(0,e.crossS-1-o)),l=Math.min(l,t))}this.tope&&Number.isFinite(e.topeA)&&(o>=e.topeA&&e.s-a<=e.topeB?s=Math.min(s,this.tope.speed):o<e.topeA&&(s=Math.min(s,Math.sqrt(this.tope.speed**2+8*(e.topeA-o)))));for(let t of this.vehicles){if(t===e||t.mode===`gone`)continue;let n=this.gapTo(e,t);if(Number.isNaN(n)||t.index>e.index&&!Number.isNaN(this.gapTo(t,e)))continue;let r=Math.max(0,n-$o);c=Math.min(c,r+t.v*t.v/8),l=Math.min(l,r)}for(let t=0;t<n.length;t++){let r=n[t],i=r.x-e.x,o=r.z-e.z,u=i*e.hx+o*e.hz;if(u<=-a)continue;let d=Math.abs(i*e.hz-o*e.hx);if(u<0){d<e.W/2+r.r+.3&&(c=l=0);continue}if(d>=e.W/2+r.r+.7)continue;let f=a+e.v*e.v/8+2;if(u>f)continue;let p=a+es,m=Math.max(0,u-p);c=Math.min(c,m),l=Math.min(l,m),s=Math.min(s,e.maxV*m/(f-p))}s=Math.min(s,Math.sqrt(8*c));let u=e.v;if(u<s)u=Math.min(s,u+Xo*t);else if(u>s){let e=Number.isFinite(c)?u*u/(2*Math.max(c,.01)):0;u=Math.max(s,u-Math.min(Qo,Math.max(Zo,e))*t)}let d=u*t;if(d>l&&(d=l,u=Math.min(u,l/t)),e.s+=d,e.v=u,!e.served&&e.stop&&e.s>=e.stopS-.05&&e.v<.5)e.s=e.stopS,e.v=0,e.mode=`dwell`,e.atStop=!0,e.dwelt=0,e.timer=fs(e.stop.dwell,10);else if(Number.isFinite(e.pullS)&&e.s>=e.pullS-.05&&e.v<.5)e.v=0,e.mode=`dwell`,e.atStop=!1,e.dwelt=0,e.timer=rs,e.called=!0,e.pullS=NaN,e.pullCall&&this.onCall(e.def.id);else if(e.s>=e.s1){this.vanish(e);return}this.pose(e)}gapTo(e,t){let n=t.x-e.x,r=t.z-e.z,i=n*e.hx+r*e.hz;if(i<=0||i>60)return NaN;let a=Math.abs(e.hx*t.hx+e.hz*t.hz),o=Math.abs(e.hx*t.hz-e.hz*t.hx),s=t.W/2*a+t.L/2*o,c=i-(t.L/2*a+t.W/2*o)-e.L/2;return!(t.stop!==null&&t.served&&t.s>t.stopS+.05&&t.lane!==e.lane&&c>0)&&Math.abs(n*e.hz-r*e.hx)-s>=e.W/2+.2?NaN:c}boxedIn(e,t){let n=e.L/2;for(let r=0;r<t.length;r++){let i=t[r],a=i.x-e.x,o=i.z-e.z,s=a*e.hx+o*e.hz;if(!(s<=-n||s>n+es)&&Math.abs(a*e.hz-o*e.hx)<e.W/2+i.r+(s<0?.3:.7))return!0}return!1}onCrossing(e){let t=Math.abs(e.hx)*(e.L/2)+Math.abs(e.hz)*(e.W/2),n=Math.abs(e.hz)*(e.L/2)+Math.abs(e.hx)*(e.W/2);return e.x+t>this.cx0-.3&&e.x-t<this.cx1+.3&&e.z+n>this.cz0&&e.z-n<this.cz1}pullOutClear(e){for(let t of this.vehicles){if(t===e||t.mode===`gone`||t.lane===e.lane)continue;let n=t.x-e.x,r=t.z-e.z,i=n*e.hx+r*e.hz;if(i>=-16&&i<=4&&Math.abs(n*e.hz-r*e.hx)<8)return!1}return!0}allowedStop(e,t,n){let r=e.s1-e.L,i=e.crossS-1-e.L/2;this.crossBusy&&e.s<=i+.05&&(r=Math.min(r,i));let a=NaN,o=i=>{if(!(i<n||i>r)){for(let[t,n]of e.noStop)if(i>t&&i<n)return;(Number.isNaN(a)||Math.abs(i-t)<Math.abs(a-t))&&(a=i)}};o(t),o(n),o(r);for(let[t,n]of e.noStop)o(t-.01),o(n+.01);return a}vanish(e){e.mode=`gone`,e.v=0,e.atStop=!1,e.pullS=NaN,e.timer=fs(e.def.gap,10),e.group.visible=!1,e.hit?.layers.set(1)}place(e,t){let n=.32*e.L,r=e.lane.at(t-n,this.a),i=e.lane.at(t+n,this.b),a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o)||1;e.x=(r.x+i.x)/2,e.z=(r.z+i.z)/2,e.hx=a/s,e.hz=o/s}pose(e){this.place(e,e.s);let t=Math.atan2(e.hx,e.hz);e.group.position.set(e.x,0,e.z),e.group.rotation.y=t,e.fp.x=e.x,e.fp.z=e.z,e.fp.heading=t}overlaps(e,t,n){let r=t.x-e.x,i=t.z-e.z;return Math.abs(r*e.hx+i*e.hz)<(e.L+t.L)/2+n&&Math.abs(r*e.hz-i*e.hx)<(e.W+t.W)/2+.2}collect(){this.live.length=0;for(let e of this.vehicles)e.mode!==`gone`&&this.live.push(e.fp)}crossingClear(){if(!this.hasCrossing)return!0;for(let e of this.vehicles)if(e.mode!==`gone`){if(this.onCrossing(e))return!1;if(Number.isFinite(e.crossS)&&e.v>.3){let t=e.crossS-(e.s+e.L/2);if(t>0&&t<e.v*e.v/8+2)return!1}}return!0}blocks(e,t){for(let n of this.vehicles){if(n.mode===`gone`||n.v>=.05)continue;let r=e-n.x,i=t-n.z;if(Math.abs(r*n.hx+i*n.hz)<n.L/2+.3&&Math.abs(r*n.hz-i*n.hx)<n.W/2+.3)return!0}return!1}pushPlayer(e,t,n,r,i=cs){let a=1/0;for(let o of this.vehicles){if(o.mode===`gone`)continue;let s=e-o.x,c=t-o.z,l=s*o.hx+c*o.hz,u=s*o.hz-c*o.hx,d=o.L/2+n,f=o.W/2+n;if(!(Math.abs(l)>=d||Math.abs(u)>=f))for(let e=0;e<4;e++){let t=e===2?d+.01:e===3?-(d+.01):l,s=e===0?f+.01:e===1?-(f+.01):u,c=Math.abs(e<2?s-u:t-l);for(let l=0;l<=2*i/ls;l++){let i=l&1?1:-1,u=(l+1>>1)*ls,d=Math.max(0,u-ls);if(Math.hypot(c,d)>=a)break;if(!this.exitFree(o,e,t,s,i*u,n,r))continue;let f=u;if(u>0)for(let a=0;a<6;a++){let a=(d+f)/2;this.exitFree(o,e,t,s,i*a,n,r)?f=a:d=a}let p=Math.hypot(c,f);p>=a||(a=p,this.exitAt(o,e,t,s,i*f,this.pushOut))}}}return a<1/0?this.pushOut:null}exitAt(e,t,n,r,i,a){return t<2?n+=i:r+=i,a.x=e.x+n*e.hx+r*e.hz,a.z=e.z+n*e.hz-r*e.hx,a}exitFree(e,t,n,r,i,a,o){let s=this.exitAt(e,t,n,r,i,this.exit);return o.isFree(s.x,s.z)&&!this.insideOther(e,s.x,s.z,a)}touches(e,t,n){return this.insideOther(null,e,t,n)}insideOther(e,t,n,r){for(let i of this.vehicles){if(i===e||i.mode===`gone`)continue;let a=t-i.x,o=n-i.z;if(Math.abs(a*i.hx+o*i.hz)<i.L/2+r&&Math.abs(a*i.hz-o*i.hx)<i.W/2+r)return!0}return!1}thingPresent(e){for(let t of this.vehicles)if(t.stop&&t.stop.thing===e)return t.mode===`dwell`&&t.atStop;for(let t of this.stops)if(t.thing===e)return!1;return!0}setLooking(e){this.looking=e}posOf(e){for(let t of this.vehicles)if(t.def.id===e&&t.mode!==`gone`)return{x:t.x,z:t.z};return null}distTo(e,t,n){for(let r of this.vehicles){if(r.def.id!==e||r.mode===`gone`)continue;let i=t-r.x,a=n-r.z,o=Math.max(0,Math.abs(i*r.hx+a*r.hz)-r.L/2),s=Math.max(0,Math.abs(i*r.hz-a*r.hx)-r.W/2);return Math.hypot(o,s)}return 1/0}hold(e,t){for(let n of this.vehicles)if(n.def.id===e&&n.mode!==`gone`&&(n.hold=Math.max(n.hold,t),n.mode===`drive`&&n.def.kind===`taxi`&&!Number.isFinite(n.pullS))){let e=n.s+n.v*n.v/8+.5,t=this.allowedStop(n,e,e);Number.isFinite(t)&&(n.pullS=t,n.pullCall=!1)}}footprints(){return this.live}dispose(){this.disposed=!0;for(let e of this.vehicles)e.group.removeFromParent();this.vehicles=[],this.live.length=0,this.hitTargets.length=0}},gs=2.3,_s=14,vs=8,ys=.02,bs=.0185,xs=3.5,Ss=6,Cs=30,ws=25,Ts=2.5,Es=7,Ds=!1,Os=class e{host;root=new He;hitTargets=[];dynamicThings=[];onHeard=()=>{};prep;lines;entries=[];byId=new Map;walkers=[];idlers=[];pets=[];flock=null;traffic=null;disposables=new Set;debug=null;bubble;bubbleEl;bubbleFor=null;bubbleLeft=0;enabled=!0;frozen=!1;clock=0;frame=0;talkingId=null;busy=!1;lastHeard=-99;stillFor=0;ema=1/60;slowFor=0;fastFor=0;fastNeed=10;minDt=1/60;restoredAt=-99;shadowDist=_s;taxiCallUntil=-99;ctx;pool=[];people=[];threats=[];tmp={x:0,z:0};pushed={x:0,z:0};heardFailed=!1;static create(t,n){let r=null;try{return r=new e(n),r.build(t),!r.entries.length&&!r.flock&&!r.traffic?(r.dispose(),null):r}catch(e){Ds||console.error(`[ambient] could not build the streets; they stay empty.`,e),Ds=!0;try{r?.dispose()}catch{}return null}}constructor(e){this.host=e,this.root.name=`ambient`,this.lines=Eo[e.lang]??Eo.spanish,this.bubbleEl=document.createElement(`div`),this.bubbleEl.className=`w-bubble`,this.bubbleEl.lang=e.lang===`chinese`?`zh-CN`:`es-MX`,this.bubble=new xa(this.bubbleEl),this.bubble.center.set(.5,1),this.bubble.visible=!1,this.root.add(this.bubble),this.ctx={clock:0,time:0,px:0,pz:0,mask:null,nav:e.nav,crossingClear:()=>!this.traffic||this.traffic.crossingClear(),walkers:this.walkers}}build(e){let t=this.host,n=this.prep=Jo(e,t);this.ctx.mask=n.mask;let r=n.cast,i=Wa(n.decor,t.lang,this.disposables);i&&this.root.add(i);let a=new At({visible:!1}),o=new L(.45,.45,1.7,8),s=new L(.4,.4,.6,8);this.disposables.add(a),this.disposables.add(o),this.disposables.add(s);let c=e=>{let t={...e,index:this.entries.length,hit:null,meshes:[],chatIndex:0,lastLine:-99,lastCall:-99,wasAnswerable:!1,layer:0,shadow:!0,seen:0,acc:0},n=t.root;if(n&&(n.traverse(e=>{e instanceof $e&&(e.castShadow&&t.meshes.push(e),e.onBeforeRender=()=>{t.seen=this.frame})}),this.root.add(n),t.talk?.chats.length)){let e=t.kind===`pet`,r=new $e(e?s:o,a);r.position.y=e?.3:.85,r.userData.target={kind:`passer`,id:t.id},n.add(r),t.hit=r,this.hitTargets.push(r)}return this.entries.push(t),this.byId.set(t.id,t),t},l=new Map;for(let e of r.walkers)try{let r=new wo(e,n.routes.get(e.route),t.mat,this.disposables),i=l.get(e.route)??0;l.set(e.route,i+1),r.setParity(i%2?-1:1),this.walkers.push(r),c({id:e.id,kind:`walker`,name:e.name,label:e.label,talk:e.talk,offstage:r.offstage,walker:r,idler:null,pet:null,root:r.char.root,head:2.1})}catch{}let u=null;for(let e of r.idlers)try{let n=new To(e,t.mat,this.disposables);e.activity===`chat`&&(u?(u.partner=n,n.partner=u,u.lead=!0,u=null):u=n),this.idlers.push(n),c({id:e.id,kind:`idler`,name:e.name,label:e.label,talk:e.talk,offstage:n.offstage,walker:null,idler:n,pet:null,root:n.char.root,head:e.pose===`sit`?1.75:2.1})}catch{}for(let e of r.pets)try{let n=e.follow?this.walkers.find(t=>t.id===e.follow)??null:null;if(e.follow&&!n)continue;let r=new Fa(e,t.lang,this.disposables,n);this.pets.push(r),c({id:e.id,kind:`pet`,name:e.name,label:e.label,talk:e.talk,offstage:r.offstage,walker:null,idler:null,pet:r,root:r.root,head:e.kind===`iguana`?.6:.95})}catch{}if(r.flock)try{let e=n.mask;this.flock=new lo(r.flock,t.mat,(t,n)=>!e.inside(t,n)||e.canStop(t,n),this.disposables),this.root.add(this.flock.mesh)}catch{this.flock=null}if(n.roads){let e=new He;e.name=`traffic`,this.root.add(e),this.traffic=new hs(n.roads,r.vehicles,t.lang,e,this.disposables),this.traffic.onCall=e=>this.taxiCalled(e),this.hitTargets.push(...this.traffic.hitTargets);for(let e of r.vehicles){e.talk?.chats.length&&c({id:e.id,kind:`vehicle`,name:e.label.text,label:e.label,talk:e.talk,offstage:!1,walker:null,idler:null,pet:null,root:null,head:1.9});let t=e.stop?n.roads.stops.find(t=>t.id===e.stop):void 0;t?.thing&&!this.dynamicThings.includes(t.thing)&&this.dynamicThings.push(t.thing)}}let d=1+this.walkers.length+this.pets.length;for(let e=0;e<d;e++)this.pool.push({x:0,z:0,r:.3,isPlayer:!1,waiting:!1}),this.threats.push({x:0,z:0});Va()&&(this.debug=new Ha(n,e?.scene??`?`,t.lang),this.root.add(this.debug.root))}has(e){return this.byId.has(e)}info(e){let t=this.byId.get(e);return t?{name:t.name,label:t.label,isAnimal:t.kind===`pet`,offstage:t.offstage}:null}posOf(e){let t=this.byId.get(e);if(!t)return this.traffic?.posOf(e)??null;let n=this.pos(t,this.tmp);return n?{x:n.x,z:n.z}:null}pos(e,t){let n=e.walker??e.idler??e.pet;if(n)return t.x=n.x,t.z=n.z,t;let r=this.traffic?.posOf(e.id);return r?(t.x=r.x,t.z=r.z,t):null}shown(e){return this.enabled?e.walker?e.walker.shown:!e.pet||e.pet.shown:!1}vehicleReady(e){return this.talkingId===e.id||this.clock<this.taxiCallUntil}nearest(e,t,n){if(this.frozen||!this.enabled)return null;let r=null,i=1/0;for(let a of this.entries){if(!a.talk?.chats.length||!this.shown(a)||a.kind===`vehicle`&&!this.vehicleReady(a))continue;let o=this.pos(a,this.tmp);if(!o)continue;let s=Math.hypot(o.x-e,o.z-t);(a.offstage?!this.canAnswer(a.id,e,t):s>n)||s<i&&(i=s,r=a)}return r?{id:r.id,d:i}:null}canAnswer(e,t,n){let r=this.byId.get(e);if(!r||this.frozen||!r.talk?.chats.length||!this.shown(r))return!1;let i=this.pos(r,this.tmp);if(!i)return!1;let a=Math.hypot(i.x-t,i.z-n);if(!r.offstage)return a<=gs;for(let r of this.prep.zones){let[i,o,s,c]=r.rect;if(t>=i&&t<=o&&n>=s&&n<=c&&a<=r.maxDist&&r.actors.includes(e))return!0}return!1}isOffstage(e){return this.byId.get(e)?.offstage??!1}zoneFor(e,t,n){let r=this.byId.get(e);if(!r)return null;let i=this.pos(r,this.tmp);if(!i)return null;let a=i.x,o=i.z,s=e=>{let[r,i,s,c]=e.rect,l=(r+i)/2,u=(s+c)/2;return Math.hypot(l-t,u-n)+Math.max(0,Math.hypot(l-a,u-o)-e.maxDist)*2},c=this.prep.zones.filter(t=>t.actors.includes(e)).sort((e,t)=>s(e)-s(t)),l=r.walker??r.pet?.leader,u=null,d=null,f=1/0,p=0;for(let t of c){let n=this.spotIn(t.rect,a,o);if(!n)continue;u??=n;let i=t.maxDist-.5;if(Math.hypot(n.x-a,n.z-o)<=i)return this.hold(e,8),n;let s=r.walker?i:i-1,c=l?l.wayTo(n.x,n.z,s):1/0;Math.abs(c)<Math.abs(f)&&(f=c,d=n,p=s)}return d&&l?(l.comeTo(d.x,d.z,p,f),d):(u&&this.hold(e,8),u)}spotIn([e,t,n,r],i,a){let o=this.host.nav,s=i=>i.x>=e&&i.x<=t&&i.z>=n&&i.z<=r,c=Math.min(t-.3,Math.max(e+.3,i)),l=Math.min(r-.3,Math.max(n+.3,a)),u=this.prep.mask,d=Math.max(0,Math.floor((e+.3-u.bounds.minX)/u.cell)),f=Math.min(u.cols-1,Math.floor((t-.3-u.bounds.minX)/u.cell)),p=Math.max(0,Math.floor((n+.3-u.bounds.minZ)/u.cell)),m=Math.min(u.rows-1,Math.floor((r-.3-u.bounds.minZ)/u.cell)),h=null,g=1/0;for(let e=p;e<=m;e++)for(let t=d;t<=f;t++){let n=u.bounds.minX+(t+.5)*u.cell,r=u.bounds.minZ+(e+.5)*u.cell;if(u.at(n,r)&134)continue;let i=Math.hypot(n-c,r-l);i<g&&(g=i,h={x:n,z:r})}return h||=o.nearestFree(c,l,1.5),h&&s(h)||(h=o.nearestFree((e+t)/2,(n+r)/2)),h?{x:h.x,z:h.z}:null}coming(e){let t=this.byId.get(e);return this.enabled&&!this.frozen&&!!(t?.walker??t?.pet?.leader)?.coming}blocks(e,t){if(this.enabled){for(let n of this.walkers)if(n.shown&&n.resting&&Math.hypot(n.x-e,n.z-t)<.55)return!0;for(let n of this.idlers)if(Math.hypot(n.x-e,n.z-t)<.55)return!0;for(let n of this.pets)if(n.shown&&n.resting&&Math.hypot(n.x-e,n.z-t)<.45)return!0}return this.traffic?.blocks(e,t)??!1}pushPlayer(e,t,n,r,i){let a=this.traffic;if(!a?.touches(n,r,i))return null;if(a.touches(e,t,i))return a.pushPlayer(n,r,i,this.host.nav);let o=a.pushPlayer(n,r,i,this.host.nav,0);return o&&Math.hypot(o.x-n,o.z-r)<=Math.hypot(n-e,r-t)+.02?o:(this.pushed.x=e,this.pushed.z=t,this.pushed)}thingPresent(e){return this.traffic&&this.dynamicThings.includes(e)?this.traffic.thingPresent(e):!0}setLooking(e){this.traffic?.setLooking(e)}setBusy(e){this.busy=e}hold(e,t){let n=this.byId.get(e);n?.walker?n.walker.hold(t):n?.pet?(n.pet.hold(t),n.pet.leader?.hold(t)):this.traffic?.hold(e,t)}beginTalk(e,t){let n=this.byId.get(e);if(!n||this.frozen||!n.talk?.chats.length)return null;this.talkingId&&this.talkingId!==e&&this.release(this.byId.get(this.talkingId));let r=n.talk.chats,i=r[n.chatIndex++%r.length];this.talkingId=e,n.walker?.beginTalk(),n.pet?.leader?.stopComing(),n.idler?.beginTalk(),n.pet&&(n.pet.talking=!0),n.kind===`vehicle`&&this.traffic?.hold(e,2);let a=n.walker??n.pet??(n.idler&&!n.idler.char.sitting?n.idler:null);a&&(a.heading+=Oa(Math.atan2(t.x-a.x,t.z-a.z)-a.heading)*.5);let o=n.walker?.char??n.idler?.char;return o&&!i.open.action&&o.talk(1.6),o&&i.gesture&&o.gesture(i.gesture),n.pet&&n.pet.perk(),this.say(n,i.open,Ts),{id:e,name:n.name,label:n.label,formal:n.talk.formal,chat:i,isAnimal:n.kind===`pet`}}passerSpeak(e,t,n,r){let i=this.byId.get(e);if(!i||this.frozen)return;let a=i.walker?.char??i.idler?.char;a&&(r?.action||a.talk(t),n&&a.gesture(n)),i.pet&&i.pet.perk(),this.say(i,r??null,Math.max(Ts,Math.min(t,6)))}endTalk(e){let t=this.byId.get(e);t&&(this.talkingId===e&&(this.emit(t,`bye`,this.pick(t,`bye`),!1,!0),this.talkingId=null),this.release(t))}release(e){e&&(this.talkingId===e.id&&(this.talkingId=null),e.walker?.endTalk(),e.idler?.endTalk(),e.pet&&(e.pet.talking=!1,e.pet.hold(.8)),e.lastLine=this.clock,e.lastCall=this.clock,e.wasAnswerable=!0)}setEnabled(e){if(e!==this.enabled){this.enabled=e;for(let t of this.entries)t.root&&(t.root.visible=e&&this.shown(t)),t.hit&&!e&&this.setLayer(t,1);this.flock&&(this.flock.mesh.visible=e),e||(this.bubble.visible=!1,this.bubbleLeft=0)}}dispose(){this.root.removeFromParent();try{this.traffic?.dispose()}catch(e){console.warn(`[ambient] traffic dispose failed`,e)}this.traffic=null,this.debug?.dispose(),this.debug=null;for(let e of this.walkers)e.char.geometries.forEach(e=>e.dispose());for(let e of this.idlers)e.char.geometries.forEach(e=>e.dispose());this.disposables.forEach(e=>e.dispose()),this.disposables.clear(),this.bubbleEl.remove(),this.entries=[],this.byId.clear()}pick(e,t){let n=e.talk?.[t]??[];return n.length||t===`call`||e.kind!==`walker`&&e.kind!==`idler`||(n=this.lines[t]),n.length?n[Math.floor(Math.random()*n.length)]:void 0}emit(e,t,n,r,i=!1){if(!n||this.frozen)return!1;let a=this.talkingId===e.id;if((this.busy||this.talkingId)&&!a||!i&&this.clock-this.lastHeard<Ss)return!1;this.lastHeard=this.clock,(t===`passing`||t===`excuse`)&&(e.lastLine=this.clock),this.say(e,n,Ts);try{this.onHeard({id:e.id,name:e.name,line:n,kind:t,answerable:r})}catch(e){this.heardFailed||console.error(`[ambient] onHeard failed`,e),this.heardFailed=!0}return!0}say(e,t,n){let r=this.bubbleEl;t?r.textContent=t.text:r.replaceChildren(document.createElement(`i`),document.createElement(`i`),document.createElement(`i`)),r.classList.toggle(`is-action`,!!t?.action),r.style.fontStyle=t?.action?`italic`:``,this.bubbleFor=e,this.bubbleLeft=n,this.placeBubble(),this.bubble.visible=this.enabled&&!this.frozen}placeBubble(){let e=this.bubbleFor;if(e){if(e.root){let t=e.root;this.bubble.position.set(t.position.x,t.position.y+e.head*t.scale.y,t.position.z)}else{let t=this.pos(e,this.tmp);t&&this.bubble.position.set(t.x,e.head,t.z)}}}taxiCalled(e){let t=this.byId.get(e);if(!t)return;this.taxiCallUntil=this.clock+6;let n=(this.traffic?.distTo(e,this.ctx.px,this.ctx.pz)??1/0)<=Es;this.emit(t,`call`,this.pick(t,`call`),n,!0)}setLayer(e,t){e.hit&&e.layer!==t&&(e.layer=t,e.hit.layers.set(t))}update(e,t,n){if(!this.frozen&&this.enabled)try{this.step(e,t,n)}catch(e){this.frozen=!0,this.bubble.visible=!1;for(let e of this.entries)this.setLayer(e,1);for(let e of this.traffic?.hitTargets??[])e.layers.set(1);console.error(`[ambient] stopped after an error; the streets stay as they are.`,e)}}step(e,t,n){this.frame++,this.clock+=e;let r=n.x,i=n.z,a=this.ctx;a.clock=this.clock,a.time=t,a.px=r,a.pz=i,this.stillFor=n.moving?0:this.stillFor+e,this.budget(e,r,i);let o=this.talkingId?this.byId.get(this.talkingId):void 0;for(let t of this.entries){if(t.kind===`vehicle`)continue;let n=t.seen>=this.frame-1,r=n||t===o,i=t.walker;i?.shed&&i.shown&&!n&&t!==o&&!i.resting&&!i.onCrossing&&!i.crossWait&&i.vanish(),r?(this.stepActor(t,e+t.acc,!0),t.acc=0):(t.acc+=e,(this.frame+t.index)%4==0&&(this.stepActor(t,t.acc,!1),t.acc=0)),t.root&&(t.root.visible=this.shown(t))}if(o?.pet?.leader&&o.pet.leader.hold(.3),o&&!o.offstage){let e=this.pos(o,this.tmp);e&&Math.hypot(e.x-r,e.z-i)>12&&this.release(o)}if(this.flock){let n=0,a=this.threats;a[n].x=r,a[n++].z=i;for(let e of this.walkers)e.shown&&(a[n].x=e.x,a[n++].z=e.z);for(let e of this.pets)e.shown&&(a[n].x=e.x,a[n++].z=e.z);this.flock.update(e,t,a,n)}if(this.traffic){let t=this.people,n=0,a=this.pool[n++];a.x=r,a.z=i,a.r=.3,a.isPlayer=!0,a.waiting=!1;for(let e of this.walkers){if(!e.shown||e.offstage)continue;let t=this.pool[n++];t.x=e.x,t.z=e.z,t.r=.3,t.isPlayer=!1,t.waiting=e.crossWait||e.crossing}for(let e of this.pets){if(!e.shown||e.offstage)continue;let t=this.pool[n++];t.x=e.x,t.z=e.z,t.r=.3,t.isPlayer=!1,t.waiting=!1}t.length=n;for(let e=0;e<n;e++)t[e]=this.pool[e];o?.kind===`vehicle`&&this.traffic.hold(o.id,1),this.traffic.update(e,t,this.stillFor),this.debug&&this.debug.update(this.traffic.footprints())}for(let e of this.entries){let t=this.shown(e);if(e.hit){let n=t&&(!e.offstage||this.canAnswer(e.id,r,i));if(this.setLayer(e,+!n),e.offstage){n?e.wasAnswerable||(!e.talk?.call?.length||this.clock-e.lastCall<ws||this.talkingId?e.wasAnswerable=!0:this.emit(e,`call`,this.pick(e,`call`),!0)&&(e.wasAnswerable=!0,e.lastCall=this.clock,e.walker?.coming||e.walker?.hold(6))):e.wasAnswerable=!1;continue}}if(!t||e.offstage||e.kind!==`walker`&&e.kind!==`idler`)continue;let a=e.walker;if(a?.yielded){a.yielded=!1;let t=this.lines.yield;this.emit(e,`yield`,t[Math.floor(Math.random()*t.length)],!1,!0);continue}if(this.talkingId||this.busy||this.clock-e.lastLine<Cs||this.clock-this.lastHeard<Ss)continue;let o=a??e.idler;if(Math.hypot(o.x-r,o.z-i)>xs||!a&&!n.moving)continue;let s=a?.avoiding?`excuse`:`passing`;this.emit(e,s,this.pick(e,s),!!e.talk?.chats.length)}if(this.bubbleLeft>0){this.bubbleLeft-=e;let t=this.bubbleFor;this.bubbleLeft<=0||!t||!this.shown(t)?(this.bubble.visible=!1,this.bubbleLeft=0):this.placeBubble()}if(this.frame%10==0)for(let e of this.entries){if(!e.root)continue;let t=e.walker??e.idler??e.pet,n=Math.hypot(t.x-r,t.z-i)<this.shadowDist;if(n!==e.shadow){e.shadow=n;for(let t of e.meshes)t.castShadow=n}}}stepActor(e,t,n){e.walker?e.walker.update(t,this.ctx,n):e.idler?e.idler.update(t,this.ctx,n):e.pet&&e.pet.update(t,this.ctx,n)}budget(e,t,n){if(this.ema+=(e-this.ema)*.05,this.minDt=Math.min(e,this.minDt+e*5e-4),this.slowFor=this.ema>ys?this.slowFor+e:0,this.fastFor=this.ema<Math.max(bs,Math.min(ys,this.minDt*1.1))?this.fastFor+e:0,this.slowFor>3){this.slowFor=0,this.clock-this.restoredAt<30&&(this.fastNeed=Math.min(120,this.fastNeed*2),this.restoredAt=-99),this.flock?.setLimit(3),this.shadowDist=vs;let e=this.walkers.filter(e=>!e.shed);if(e.length>4){let r=null,i=-1;for(let a of e){if(a.talking||a.holdLeft>0||a.coming)continue;let e=Math.hypot(a.x-t,a.z-n);e>i&&(i=e,r=a)}r&&(r.shed=!0)}}else if(this.fastFor>this.fastNeed){this.fastFor=0,this.shadowDist!==_s&&(this.restoredAt=this.clock);for(let e of this.walkers)e.shed=!1;this.flock?.setLimit(Mo.birds),this.shadowDist=_s}}},ks=.3,As=3.4,js=6.2,Ms=2.3,Ns=1.9,Ps=1.35,Fs=e=>e.kind===`thing`?Ns:Ms,Is=e=>e.kind===`thing`?.95:1.25,Ls=new I(9,16,7),Rs=2048,zs=new K(`#78aee0`),Bs=new K(`#b9d5f0`),Vs=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Hs=`
#include <common>
uniform vec3 horizon;
uniform vec3 zenith;
uniform vec3 haze;
uniform vec3 sunDir;
varying vec3 vDir;
#include <dithering_pars_fragment>
void main() {
  vec3 d = normalize(vDir);
  float up = clamp(d.y, 0.0, 1.0);
  // Most of the change happens low in the sky, where the camera can see it.
  float t = 1.0 - pow(1.0 - up, 4.5);
  vec3 col = mix(horizon, zenith, t);
  // A warm glow low in the sun's direction. It is zero right at the horizon,
  // so the sky still meets the fog without a seam.
  float toSun = max(dot(normalize(vec3(d.x, 0.0, d.z) + vec3(0.0, 0.001, 0.0)), sunDir), 0.0);
  col = mix(col, haze, pow(toSun, 6.0) * smoothstep(0.0, 0.06, up) * (1.0 - t) * 0.4);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <dithering_fragment>
}`,Us=(e,t)=>1-Math.exp(-e*t),Ws=e=>Math.atan2(Math.sin(e),Math.cos(e)),Gs=e=>e instanceof HTMLElement&&(e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName)),Ks=class{container;callbacks;renderer;labels=new Da;scene=new tt;camera=new Ze(48,1,.1,400);sun=new F(`#ffe9cc`,2.55);hemi=new Ve(`#dce9f5`,`#c7b497`,1.5);sunAxes={x:new I,y:new I,z:Ls.clone().normalize()};sky;raycaster=new rt;groundPlane=new Wt(new I(0,1,0),0);marker;markerLife=0;world=null;raf=0;last=0;width=1;height=1;resizeObserver;yaw=0;pitch=.6;distance=9;yawGoal=null;pitchGoal=null;camTarget=new I;inset={right:0,bottom:0};insetGoal={right:0,bottom:0};keys=new Set;pointers=new Map;press=null;pinch=0;path=[];stuckTime=0;pending=null;near=null;talking=null;looking=null;walkedAway=!1;moved=!1;thinking=null;npcMarks={};thingGoals=new Set;disposed=!1;ambient=null;streetOn=!0;passer=null;dynamic=[];tries=0;ambientPlayer={x:0,z:0,moving:!1};vehicles=new Set;constructor(e,t){this.container=e,this.callbacks=t,this.renderer=new ba({antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.toneMapping=7,this.renderer.toneMappingExposure=1;let n=this.renderer.domElement;n.className=`world-canvas`,n.tabIndex=0,n.setAttribute(`aria-label`,`3D world. Use W A S D or the arrow keys to walk, and E to talk.`),e.appendChild(n),this.labels.domElement.className=`world-labels`,e.appendChild(this.labels.domElement),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(Rs,Rs),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.03,this.sun.shadow.radius=2.6,this.scene.add(this.sun,this.sun.target,this.hemi);let r=this.sunAxes;r.x.crossVectors(new I(0,1,0),r.z).normalize(),r.y.crossVectors(r.z,r.x);let i=new I(Ls.x,0,Ls.z).normalize();this.sky=new $e(new W(300,32,16),new Jt({uniforms:{horizon:{value:new K},zenith:{value:new K},haze:{value:new K},sunDir:{value:i}},vertexShader:Vs,fragmentShader:Hs,side:1,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,dithering:!0})),this.sky.renderOrder=-1e3,this.sky.frustumCulled=!1,this.sky.visible=!1,this.scene.add(this.sky),this.marker=new $e(new jt(.16,.24,36),new At({color:`#191c24`,transparent:!0,opacity:0,depthWrite:!1})),this.marker.rotation.x=-Math.PI/2,this.marker.visible=!1,this.scene.add(this.marker),n.addEventListener(`pointerdown`,this.onPointerDown),n.addEventListener(`pointermove`,this.onPointerMove),n.addEventListener(`pointerup`,this.onPointerUp),n.addEventListener(`pointercancel`,this.onPointerUp),n.addEventListener(`wheel`,this.onWheel,{passive:!1}),n.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`blur`,this.onBlur),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.resize(),this.last=performance.now(),this.raf=requestAnimationFrame(this.frame)}load(e){this.unload();let{def:t}=e,n=new Rt(e.lang,!!e.ambient?.roads);t.build(n),n.finalize(),this.scene.add(n.root),this.scene.background=new K(t.sky),this.scene.fog=new Oe(t.sky,t.fog[0],t.fog[1]),this.marker.material.color.set(e.accent);let r=new K(t.sky),i=this.sky.material.uniforms;i.horizon.value.copy(r),i.zenith.value.copy(r).lerp(zs,.72),i.haze.value.copy(r).lerp(new K(`#fff1da`),.8),this.sky.visible=!0,this.hemi.color.copy(r).lerp(Bs,.6);let a=t.shadowSize;Object.assign(this.sun.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:80}),this.sun.shadow.camera.updateProjectionMatrix();let o=new Map,s=e=>{let t=o.get(e);return t||(t=e===`vertex-colors`?new wt({vertexColors:!0,roughness:.72,metalness:0}):new wt({color:e,roughness:.75,metalness:0}),o.set(e,t)),t},c=[],l=new eo(e.playerLook,s);l.heading=t.spawn.yaw,l.root.position.set(t.spawn.x,0,t.spawn.z),this.scene.add(l.root),c.push(l.root);let u=[...n.colliders],d=[],f=new L(.5,.5,1.9,10),p=new At({visible:!1});n.disposables.add(f),n.disposables.add(p);let m=new Map(e.npcs.map(e=>[e.id,e])),h=[];for(let t of n.npcs){let n=m.get(t.id);if(!n)continue;let r=new eo(n.look,s);r.heading=t.facing,r.sitting=t.pose===`sit`,r.root.position.set(t.x,0,t.z),this.scene.add(r.root),c.push(r.root),u.push({kind:`circle`,x:t.x,z:t.z,r:.32});let i=new $e(f,p);i.position.set(t.x,.95,t.z),i.userData.target={kind:`npc`,id:t.id},this.scene.add(i),c.push(i),d.push(i);let a=document.createElement(`div`);a.className=`w-tag`;let o=document.createElement(`span`);o.textContent=n.name;let l=document.createElement(`span`);l.className=`w-tag-dots`,l.setAttribute(`aria-hidden`,`true`),l.append(document.createElement(`i`),document.createElement(`i`),document.createElement(`i`)),a.append(o,l),a.lang=e.speechLang;let g=new xa(a);g.position.set(0,r.sitting?1.75:2.1,0),r.root.add(g),h.push({id:t.id,char:r,x:t.x,z:t.z,facing:t.facing,pose:t.pose,tag:a,label:g,greeted:!1})}let g=new W(.45,10,8);n.disposables.add(g);let _=new Map(e.things.map(e=>[e.id,e])),v=[];for(let t of n.things){let n=_.get(t.id);if(!n)continue;let r=new $e(g,p);r.position.set(t.x,t.y,t.z),r.userData.target={kind:`thing`,id:t.id},this.scene.add(r),c.push(r),d.push(r);let i=document.createElement(`div`);i.className=`w-thing`;let a=document.createElement(`span`);a.className=`w-dot`;let o=document.createElement(`span`);o.className=`w-word`,o.textContent=n.label,o.lang=e.speechLang,i.append(a,o);let s=new xa(i);s.position.set(t.x,t.y+.35,t.z),this.scene.add(s),c.push(s),v.push({id:t.id,x:t.x,y:t.y,z:t.z,el:i,label:s,hit:r})}let y=n.occluders.map(e=>{let t=[];return e.traverse(e=>e instanceof $e&&t.push(e)),{meshes:t,mats:t.map(e=>e.material),opacity:1,hit:!1}});this.world={def:t,builder:n,player:l,pos:{x:t.spawn.x,z:t.spawn.z},npcs:h,things:v,hitTargets:d,occluders:y,occluderMeshes:y.flatMap(e=>e.meshes),colliders:u,walls:[...n.wallRects],nav:new Do(t.bounds,t.navCell,u,.36),extra:c,characterMats:o};let b=this.world,x=e.ambient?Os.create(e.ambient,{lang:e.lang,bounds:t.bounds,nav:b.nav,colliders:b.colliders,npcs:b.npcs,things:b.things,mat:s}):null;e.ambient?.roads&&!x?this.load({...e,ambient:null}):(this.ambient=x,this.streetOn=!0,this.passer=null,this.tries=0,this.dynamic=[],this.vehicles=new Set(e.ambient?.cast?.[e.lang]?.vehicles?.map(e=>e.id)??[]),x&&(this.scene.add(x.root),b.hitTargets.push(...x.hitTargets),x.onHeard=e=>this.callbacks.onHeard?.(e),this.dynamic=b.things.filter(e=>x.dynamicThings.includes(e.id))),this.yaw=t.camera.yaw,this.pitch=t.camera.pitch,this.distance=t.camera.distance,this.yawGoal=this.pitchGoal=null,this.camTarget.set(t.spawn.x,Ps,t.spawn.z),this.path=[],this.pending=null,this.talking=null,this.looking=null,this.thinking=null,this.near=null,this.applyMarks())}unload(){let e=this.world;if(!e)return;this.world=null;let t=this.ambient;t&&(t.root.removeFromParent(),t.root.traverse(e=>{e instanceof xa&&e.element.remove()}),t.dispose()),this.ambient=null,this.passer=null,this.dynamic=[],this.scene.remove(e.builder.root);for(let t of e.extra)t.removeFromParent(),t.traverse(e=>{e instanceof xa&&e.element.remove()});for(let t of e.npcs)t.tag.remove(),t.char.geometries.forEach(e=>e.dispose());e.player.geometries.forEach(e=>e.dispose()),e.characterMats.forEach(e=>e.dispose()),e.builder.disposables.forEach(e=>e.dispose())}setTalking(e){let t=this.world;if(this.talking=e,this.walkedAway=!1,this.ambient?.setBusy(!!e),this.path=[],this.pending=null,!t||!e){this.pitchGoal=null;return}let n=t.npcs.find(t=>t.id===e);if(!n)return;let r=n.x-t.pos.x,i=n.z-t.pos.z;this.yawGoal=Math.atan2(-r,-i)+.55,this.pitchGoal=Math.max(t.def.camera.minPitch+.08,Math.min(this.pitch,.62))}setLooking(e){this.looking=e,this.walkedAway=!1,this.ambient?.setLooking(e)}hasStreets(){return!!this.ambient}hasPasser(e){return!!this.ambient?.has(e)}passerTalk(e){return this.passer?.id===e?this.passer.talk:null}passerSpeak(e,t,n,r){this.ambient?.passerSpeak(e,t,n,r)}endPasser(e){this.passer?.id===e&&this.dropPasser()}passerInfo(e){let t=this.ambient?.info(e);return t?{name:t.name,label:t.label,isAnimal:t.isAnimal}:null}setStreetLife(e){this.streetOn=e,this.ambient?.setEnabled(e),e||(this.dropPasser(),this.pending?.kind===`passer`&&(this.pending=null),this.near?.kind===`passer`&&this.setNear(null))}dropPasser(){let e=this.passer?.id;e&&(this.passer=null,this.ambient?.endTalk(e))}npcSpeak(e,t){this.world?.npcs.find(t=>t.id===e)?.char.talk(t)}gesture(e,t){this.world?.npcs.find(t=>t.id===e)?.char.gesture(t)}setThinking(e){this.thinking=e;for(let t of this.world?.npcs??[])t.char.thinking=t.id===e,t.tag.classList.toggle(`is-thinking`,t.id===e)}setMarks(e,t){this.npcMarks=e,this.thingGoals=new Set(t),this.applyMarks()}applyMarks(){for(let e of this.world?.npcs??[]){let t=this.npcMarks[e.id];e.tag.classList.toggle(`mark-offer`,t===`offer`),e.tag.classList.toggle(`mark-goal`,t===`goal`),e.tag.classList.toggle(`is-thinking`,e.id===this.thinking)}for(let e of this.world?.things??[])e.el.classList.toggle(`is-goal`,this.thingGoals.has(e.id))}setInset(e,t){this.insetGoal={right:e,bottom:t}}interactNearest(){this.near&&this.interact(this.near)}focus(){this.renderer.domElement.focus({preventScroll:!0})}dispose(){this.disposed=!0,cancelAnimationFrame(this.raf),this.unload(),this.resizeObserver.disconnect(),window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keyup`,this.onKeyUp),window.removeEventListener(`blur`,this.onBlur),this.marker.geometry.dispose(),this.marker.material.dispose(),this.sky.geometry.dispose(),this.sky.material.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove(),this.labels.domElement.remove()}onKeyDown=e=>{if(Gs(e.target)||e.metaKey||e.ctrlKey||e.altKey)return;let t=e.target instanceof HTMLButtonElement||e.target instanceof HTMLAnchorElement;e.code===`KeyE`||!t&&(e.code===`Enter`||e.code===`Space`)?this.near&&!e.repeat&&(e.preventDefault(),this.interact(this.near)):[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`ShiftLeft`,`ShiftRight`].includes(e.code)&&(e.code.startsWith(`Arrow`)&&e.preventDefault(),this.keys.add(e.code))};onKeyUp=e=>{this.keys.delete(e.code)};onBlur=()=>{this.keys.clear()};onPointerDown=e=>{if(this.renderer.domElement.setPointerCapture(e.pointerId),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===1)this.press={id:e.pointerId,x:e.clientX,y:e.clientY,moved:!1};else{this.press=null;let[e,t]=[...this.pointers.values()];this.pinch=Math.hypot(e.x-t.x,e.y-t.y)}};onPointerMove=e=>{let t=this.pointers.get(e.pointerId);if(!t){e.pointerType===`mouse`&&this.hover(e);return}let n=e.clientX-t.x,r=e.clientY-t.y;if(this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.pointers.size===2){let[e,t]=[...this.pointers.values()],n=Math.hypot(e.x-t.x,e.y-t.y);this.pinch>0&&n>0&&this.zoom(this.pinch/n),this.pinch=n}else if(this.press&&(!this.press.moved&&Math.hypot(e.clientX-this.press.x,e.clientY-this.press.y)>6&&(this.press.moved=!0),this.press.moved)){let e=this.world?.def;this.yaw-=n*.0062,this.pitch=Math.min(1.3,Math.max(e?.camera.minPitch??.2,this.pitch+r*.0045)),this.yawGoal=null,this.pitchGoal=null}};onPointerUp=e=>{let t=this.press;this.pointers.delete(e.pointerId),this.pointers.size<2&&(this.pinch=0),t&&t.id===e.pointerId&&!t.moved&&e.type===`pointerup`&&this.click(e.clientX,e.clientY),this.pointers.size||(this.press=null)};onWheel=e=>{e.preventDefault(),this.zoom(Math.exp(e.deltaY*.0012))};zoom(e){let t=this.world?.def.camera.distance??9;this.distance=Math.min(t*1.8,Math.max(3.2,this.distance*e))}ray(e,t){let n=this.renderer.domElement.getBoundingClientRect(),r=new en((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1);return this.raycaster.setFromCamera(r,this.camera),this.raycaster}pick(e,t){let n=this.world;if(!n)return null;let r=null;for(let i of this.ray(e,t).intersectObjects(n.hitTargets,!1)){let e=i.object.userData.target;if(e){if(e.kind===`passer`)!r&&this.streetOn&&(r={target:e,d:i.distance});else{if(!r||i.distance-r.d<=1.5)return e;break}}}return r?.target??null}hover(e){this.renderer.domElement.style.cursor=this.pick(e.clientX,e.clientY)?`pointer`:``}click(e,t){if(!this.world)return;this.focus();let n=this.pick(e,t);if(n){this.goTo(n);return}let r=this.ray(e,t).ray.intersectPlane(this.groundPlane,new I);r&&this.walkTo(r.x,r.z,null)}goTo(e){this.tries=0,this.walkToTarget(e)}walkToTarget(e){let t=this.world,n=this.targetPos(e);if(!t||!n||e.kind===`thing`&&!this.thingHere(e.id))return;if(e.kind===`passer`){let n=this.ambient;if(!n||!this.streetOn)return;if(n.isOffstage(e.id)){if(n.canAnswer(e.id,t.pos.x,t.pos.z))this.interact(e);else{let r=n.zoneFor(e.id,t.pos.x,t.pos.z);r&&this.walkTo(r.x,r.z,e)}return}}let r=Fs(e),i=Math.hypot(n.x-t.pos.x,n.z-t.pos.z);if(i<=r&&!this.wallBetween(n)&&(e.kind!==`passer`||this.passerStill(e.id))){this.interact(e);return}e.kind===`passer`&&this.ambient?.hold(e.id,Math.min(12,Math.max(4,i/As+2)));let a=Is(e),o=this.approach(n,a);o?this.follow(o,e):i>.01&&this.walkTo(n.x-(n.x-t.pos.x)/i*a,n.z-(n.z-t.pos.z)/i*a,e)}wallBetween(e){let t=this.world,n=e.x-t.pos.x,r=e.z-t.pos.z,i=Math.hypot(n,r);if(i<.2)return!1;let a=(i-.12)/i;return t.walls.some(e=>qs(t.pos.x,t.pos.z,t.pos.x+n*a,t.pos.z+r*a,e))}approach(e,t){let n=this.world,r=Math.atan2(n.pos.x-e.x,n.pos.z-e.z),i=null,a=1/0;for(let o of[t,t+.45]){for(let t=0;t<8;t++){let s=r+(t%2?1:-1)*Math.ceil(t/2)*(Math.PI/4),c=e.x+Math.sin(s)*o,l=e.z+Math.cos(s)*o;if(!n.nav.isFree(c,l)||this.ambient?.blocks(c,l)||!n.nav.clearLine(c,l,e.x+Math.sin(s)*.85,e.z+Math.cos(s)*.85))continue;let u=n.nav.findPath(n.pos.x,n.pos.z,c,l);if(!u?.length)continue;let d=0,f=n.pos.x,p=n.pos.z;for(let e of u)d+=Math.hypot(e.x-f,e.z-p),f=e.x,p=e.z;d<a&&(i=u,a=d)}if(a<1/0)break}return i}walkTo(e,t,n){let r=this.world,i=r.nav.findPath(r.pos.x,r.pos.z,e,t);i&&i.length&&this.follow(i,n)}follow(e,t){this.path=e,this.pending=t,this.stuckTime=0;let n=e[e.length-1];this.marker.position.set(n.x,.03,n.z),this.marker.visible=!0,this.markerLife=1,this.markMoved()}markMoved(){this.moved||(this.moved=!0,this.callbacks.onMove())}targetPos(e){let t=this.world;return t?e.kind===`passer`?this.ambient?.posOf(e.id)??null:e.kind===`npc`?t.npcs.find(t=>t.id===e.id)??null:t.things.find(t=>t.id===e.id)??null:null}canTalkToPasser(e){let t=this.world,n=this.ambient;if(!t||!n||!this.streetOn)return!1;if(n.isOffstage(e))return n.canAnswer(e,t.pos.x,t.pos.z);let r=n.posOf(e);return!!r&&Math.hypot(r.x-t.pos.x,r.z-t.pos.z)<=2.8&&!this.wallBetween(r)&&this.passerStill(e)}passerStill(e){if(!this.vehicles.has(e))return!0;let t=this.ambient?.posOf(e);return!!t&&!!this.ambient?.blocks(t.x,t.z)}thingHere(e){return!this.ambient||this.ambient.thingPresent(e)}arrive(e){let t=this.world;if(e.kind===`passer`){this.canTalkToPasser(e.id)?this.interact(e):this.ambient?.coming(e.id)?this.pending=e:this.tries++<2&&this.walkToTarget(e);return}if(e.kind===`thing`&&!this.thingHere(e.id))return;let n=this.targetPos(e);n&&Math.hypot(n.x-t.pos.x,n.z-t.pos.z)<=Fs(e)+.5&&this.interact(e)}interact(e){let t=this.world,n=this.targetPos(e);if(t&&n&&(e.kind!==`thing`||this.thingHere(e.id))){if(e.kind===`passer`){let n=this.ambient;if(!n||!this.streetOn)return;if(this.passer?.id!==e.id){let r=n.beginTalk(e.id,t.pos);if(!r)return;this.dropPasser(),this.passer={id:e.id,talk:r}}}else this.dropPasser();this.path=[],this.pending=null,t.player.heading=Math.atan2(n.x-t.pos.x,n.z-t.pos.z),this.callbacks.onInteract(e)}}setNear(e){(e?.id!==this.near?.id||e?.kind!==this.near?.kind)&&(this.near=e,this.callbacks.onNear(e))}resize(){let e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);this.width=e,this.height=t,this.renderer.setSize(e,t,!1),this.labels.setSize(e,t),this.camera.aspect=e/t;let n=Math.tan(Dt.degToRad(24));this.camera.fov=e/t>=.85?48:Math.min(72,Dt.radToDeg(2*Math.atan(n*.85*t/e))),this.applyInset()}applyInset(){let{right:e,bottom:t}=this.inset;e<.5&&t<.5?this.camera.clearViewOffset():this.camera.setViewOffset(this.width,this.height,e/2,t/2,this.width,this.height),this.camera.updateProjectionMatrix()}frame=e=>{if(this.disposed)return;this.raf=requestAnimationFrame(this.frame);let t=Math.min(.05,(e-this.last)/1e3);this.last=e;let n=e/1e3;this.world&&this.update(this.world,t,n),this.renderer.render(this.scene,this.camera),this.labels.render(this.scene,this.camera)};update(e,t,n){let r=e.pos,i={x:r.x,z:r.z},a=0,o=0,s=this.keys,c=(s.has(`KeyW`)||s.has(`ArrowUp`)?1:0)-(s.has(`KeyS`)||s.has(`ArrowDown`)?1:0),l=(s.has(`KeyD`)||s.has(`ArrowRight`)?1:0)-(s.has(`KeyA`)||s.has(`ArrowLeft`)?1:0),u=0;if(c||l){this.path=[],this.pending=null;let e=Math.sin(this.yaw),t=Math.cos(this.yaw);a=-e*c+t*l,o=-t*c-e*l;let n=Math.hypot(a,o);a/=n,o/=n,u=s.has(`ShiftLeft`)||s.has(`ShiftRight`)?js:As,this.markMoved()}else if(this.path.length){let e=this.path[0],n=e.x-r.x,i=e.z-r.z,s=Math.hypot(n,i);s<.12?this.path.shift():(u=Math.min(3.8,s/t),a=n/s,o=i/s)}if(u>0){let n=r.x+a*u*t,i=r.z+o*u*t;for(let t=0;t<2;t++)for(let t of e.colliders){let e=ko(t,n,i,ks);n=e.x,i=e.z}let s=e.def.bounds;r.x=Math.min(s.maxX-ks,Math.max(s.minX+ks,n)),r.z=Math.min(s.maxZ-ks,Math.max(s.minZ+ks,i));let c=Math.atan2(a,o);e.player.heading+=Ws(c-e.player.heading)*Us(12,t)}let d=this.ambient;if(d){let e=d.pushPlayer(i.x,i.z,r.x,r.z,ks);e&&(r.x=e.x,r.z=e.z);let a=this.ambientPlayer;a.x=r.x,a.z=r.z,a.moving=u>0,d.update(t,n,a)}let f=Math.hypot(r.x-i.x,r.z-i.z);if(this.path.length&&u>0&&(this.stuckTime=f<u*t*.2?this.stuckTime+t:0,this.stuckTime>.6&&(this.path=[])),!this.path.length&&this.pending){let e=this.pending;this.pending=null,this.arrive(e)}e.player.root.position.set(r.x,0,r.z),e.player.animate(t,n,f,f/Math.max(t,.001));let p=null;for(let i of e.npcs){let e=r.x-i.x,a=r.z-i.z,o=Math.hypot(e,a),s=this.talking===i.id||o<3.2,c=s||o<7,l=Math.atan2(e,a);if(i.pose===`stand`){let e=s?l:i.facing;i.char.heading+=Ws(e-i.char.heading)*Us(5,t)}let d=c?Ws(l-i.char.heading):0;i.char.headTurn=Math.abs(d)<1.9?Math.max(-1,Math.min(1,d)):0,!i.greeted&&o<5&&u>0&&this.talking!==i.id&&(i.greeted=!0,i.char.gesture(`wave`)),i.char.animate(t,n+i.x,0,0),i.tag.classList.toggle(`is-near`,o<=Ms||this.talking===i.id),i.tag.classList.toggle(`is-far`,o>26&&!this.npcMarks[i.id]),o<=Ms&&(!p||o<p.d)&&!this.wallBetween(i)&&(p={id:i.id,d:o})}if(d)for(let e of this.dynamic){let t=d.thingPresent(e.id);e.label.visible=t,e.hit.layers.set(+!t)}let m=null;for(let t of e.things){if(d&&!d.thingPresent(t.id))continue;let e=Math.hypot(r.x-t.x,r.z-t.z);t.el.classList.toggle(`is-near`,e<=2.5),t.el.classList.toggle(`is-far`,e>9&&!this.thingGoals.has(t.id)),e<=Ns&&(!m||e<m.d)&&!this.wallBetween(t)&&(m={id:t.id,d:e})}let h=null;if(d&&this.streetOn&&!p&&!m){let e=d.nearest(r.x,r.z,Ms);if(e&&d.isOffstage(e.id))h=e.id;else if(e){let t=d.posOf(e.id);t&&!this.wallBetween(t)&&(h=e.id)}}let g=p?{kind:`npc`,id:p.id}:m?{kind:`thing`,id:m.id}:h?{kind:`passer`,id:h}:null;if(this.setNear(g),this.looking&&!this.talking){let t=e.things.find(e=>e.id===this.looking);t&&Math.hypot(t.x-r.x,t.z-r.z)>3.3&&!this.walkedAway&&(this.walkedAway=!0,this.callbacks.onWalkAway())}if(this.talking){let n=e.npcs.find(e=>e.id===this.talking);if(n){let i=Math.hypot(n.x-r.x,n.z-r.z);u===0&&(e.player.heading+=Ws(Math.atan2(n.x-r.x,n.z-r.z)-e.player.heading)*Us(8,t)),i>4.5&&!this.walkedAway&&(this.walkedAway=!0,this.callbacks.onWalkAway())}}let _=0;if(this.passer&&d){let n=this.passer.id,i=d.posOf(n);if(!i||!this.streetOn||(d.isOffstage(n)?!d.canAnswer(n,r.x,r.z):Math.hypot(i.x-r.x,i.z-r.z)>3.5))this.dropPasser(),this.callbacks.onWalkAway();else if(i){let n=Math.atan2(i.x-r.x,i.z-r.z);u===0&&(e.player.heading+=Ws(n-e.player.heading)*Us(8,t));let a=Ws(n-e.player.heading);_=Math.abs(a)<1.9?Math.max(-1,Math.min(1,a)):0}}e.player.headTurn=_;let v=new I(r.x,Ps,r.z),y=this.talking?e.npcs.find(e=>e.id===this.talking):null;if(y&&v.set((r.x+y.x)/2,Ps,(r.z+y.z)/2),this.camTarget.lerp(v,Us(7,t)),this.yawGoal!==null){let e=Ws(this.yawGoal-this.yaw);this.yaw+=e*Us(3.5,t),Math.abs(e)<.005&&(this.yawGoal=null)}this.pitchGoal!==null&&(this.pitch+=(this.pitchGoal-this.pitch)*Us(3.5,t));let b=y?Math.min(this.distance,7):this.distance,x=Math.cos(this.pitch);this.camera.position.set(this.camTarget.x+Math.sin(this.yaw)*x*b,Math.max(.5,this.camTarget.y+Math.sin(this.pitch)*b),this.camTarget.z+Math.cos(this.yaw)*x*b),this.camera.lookAt(this.camTarget);let S=Us(9,t),C=this.inset.right+(this.insetGoal.right-this.inset.right)*S,w=this.inset.bottom+(this.insetGoal.bottom-this.inset.bottom)*S;if(Math.abs(C-this.inset.right)>.05||Math.abs(w-this.inset.bottom)>.05?(this.inset={right:C,bottom:w},this.applyInset()):(this.inset.right!==this.insetGoal.right||this.inset.bottom!==this.insetGoal.bottom)&&(this.inset={...this.insetGoal},this.applyInset()),e.occluderMeshes.length){e.occluders.forEach(e=>e.hit=!1);let n=new I(r.x,1.1,r.z).clone().sub(this.camera.position),i=n.length();this.raycaster.set(this.camera.position,n.normalize()),this.raycaster.far=i-.4;for(let t of this.raycaster.intersectObjects(e.occluderMeshes,!1)){let n=e.occluders.find(e=>e.meshes.includes(t.object));n&&(n.hit=!0)}this.raycaster.far=1/0;for(let n of e.occluders){let e=n.hit?.16:1;if(!(Math.abs(n.opacity-e)<.001)){n.opacity+=(e-n.opacity)*Us(10,t),Math.abs(n.opacity-e)<.01&&(n.opacity=e);for(let e of n.mats)e.opacity=n.opacity,e.depthWrite=n.opacity>.98}}}let T=this.sunAxes,E=2*e.def.shadowSize/Rs,D=Math.round((r.x*T.x.x+r.z*T.x.z)/E)*E,O=Math.round((r.x*T.y.x+r.z*T.y.z)/E)*E,k=r.x*T.z.x+r.z*T.z.z,A=this.sun.target.position.set(0,0,0).addScaledVector(T.x,D).addScaledVector(T.y,O).addScaledVector(T.z,k);if(this.sun.position.copy(A).add(Ls),this.sky.position.copy(this.camera.position),this.markerLife>0){this.markerLife=Math.max(0,this.markerLife-t*1.4),this.marker.material.opacity=this.markerLife*.8;let e=1+(1-this.markerLife)*.6;this.marker.scale.set(e,e,e),this.marker.visible=this.markerLife>0}}};function qs(e,t,n,r,i){let a=n-e,o=r-t,s=[-a,a,-o,o],c=[e-i.minX,i.maxX-e,t-i.minZ,i.maxZ-t],l=0,u=1;for(let e=0;e<4;e++){if(s[e]===0){if(c[e]<0)return!1;continue}let t=c[e]/s[e];if(s[e]<0){if(t>u)return!1;t>l&&(l=t)}else{if(t<l)return!1;t<u&&(u=t)}}return!0}var $=i(),Js={spanish:`Contestar`,chinese:`回答`},Ys=e=>e.answerable?6e3:3500;function Xs({items:e,lang:t,speechLang:n,showPinyin:r,className:i,onAnswer:a,onDone:o}){return(0,$.jsx)(`ul`,{className:i?`world-heard ${i}`:`world-heard`,"aria-live":`polite`,children:e.map(e=>(0,$.jsx)(Zs,{item:e,lang:t,speechLang:n,showPinyin:r,onAnswer:a,onDone:o},e.key))})}function Zs({item:e,lang:t,speechLang:n,showPinyin:r,onAnswer:i,onDone:a}){let{key:o,line:s}=e,c=Ys(s);return(0,X.useEffect)(()=>{let e=setTimeout(()=>a(o),c);return()=>clearTimeout(e)},[o,c,a]),(0,$.jsxs)(`li`,{style:{"--life":`${c}ms`},children:[(0,$.jsxs)(`p`,{children:[(0,$.jsxs)(`span`,{className:`world-heard-name`,lang:n,children:[s.name,`:`]}),` `,(0,$.jsx)(`span`,{className:s.line.action?`passer-action`:void 0,lang:n,children:s.line.text}),r&&s.line.pinyin&&(0,$.jsxs)(`span`,{className:`world-heard-pinyin`,children:[` (`,s.line.pinyin,`)`]}),(0,$.jsxs)(`span`,{className:`world-heard-en`,children:[` — `,s.line.en]})]}),s.answerable&&(0,$.jsx)(`button`,{type:`button`,lang:n,title:`Answer`,onClick:()=>i(s.id),children:Js[t]})]})}function Qs({phrases:e,speechLang:t,showPinyin:n,onPick:r}){return(0,$.jsx)(`ul`,{className:`mphrases`,children:e.map(e=>(0,$.jsxs)(`li`,{children:[(0,$.jsxs)(`span`,{className:`mphrase-main`,children:[r?(0,$.jsx)(`button`,{type:`button`,className:`mphrase-text`,lang:t,onClick:()=>r(e.text),title:`Put it in the message box`,children:e.text}):(0,$.jsx)(`span`,{className:`mphrase-text`,lang:t,children:e.text}),(0,$.jsx)(g,{text:e.text,size:`s`})]}),n&&e.pinyin&&(0,$.jsx)(`span`,{className:`mphrase-pinyin`,children:e.pinyin}),(0,$.jsx)(`span`,{className:`mphrase-en`,children:e.en})]},e.text))})}function $s({mission:e,record:t,here:n,placeLabel:r,findWord:i,speechLang:a,showPinyin:o,onGo:s,onStop:c,onPhrase:l}){let u=t?.done??[];return(0,$.jsxs)(`section`,{className:`mtrack`,"aria-label":`Current mission`,children:[(0,$.jsxs)(`div`,{className:`mtrack-head`,children:[(0,$.jsx)(`span`,{className:`mkicker`,children:`Mission`}),(0,$.jsx)(`button`,{type:`button`,className:`link-button mtrack-stop`,onClick:c,children:`Stop`})]}),(0,$.jsx)(`h2`,{className:`mtrack-title`,children:e.title}),!n&&(0,$.jsxs)(`p`,{className:`mtrack-away`,children:[`This mission is at `,r,`.`,` `,(0,$.jsx)(`button`,{type:`button`,className:`link-button`,onClick:s,children:`Go there`})]}),(0,$.jsx)(`ol`,{className:`msteps`,children:e.steps.map(e=>{let t=u.includes(e.id),n=e.thing?i(e.thing):void 0;return(0,$.jsxs)(`li`,{className:t?`is-done`:void 0,children:[(0,$.jsx)(`span`,{className:`mcheck`,"aria-hidden":`true`}),(0,$.jsxs)(`span`,{className:`mstep-text`,children:[e.text,n&&(0,$.jsx)(`span`,{className:`mstep-word`,lang:a,children:n.term}),t&&(0,$.jsx)(`span`,{className:`sr-only`,children:` (done)`})]})]},e.id)})}),(0,$.jsxs)(`details`,{className:`mtrack-help`,children:[(0,$.jsx)(`summary`,{children:`Useful phrases`}),(0,$.jsx)(Qs,{phrases:e.phrases,speechLang:a,showPinyin:o,onPick:l})]})]})}function ec({missions:e,records:t,activeId:n,giverName:r,placeLabel:i,error:a,onRetry:o,onStart:s,onStop:c,onClose:l}){return(0,$.jsxs)(`section`,{className:`mpanel`,"aria-label":`Missions`,children:[(0,$.jsxs)(`div`,{className:`mpanel-head`,children:[(0,$.jsxs)(`h2`,{children:[`Missions at `,i]}),(0,$.jsx)(`button`,{type:`button`,className:`world-close`,onClick:l,"aria-label":`Close missions`,children:`×`})]}),a?(0,$.jsxs)(`p`,{className:`mpanel-note`,children:[a,` `,(0,$.jsx)(`button`,{type:`button`,className:`link-button`,onClick:o,children:`Try again`})]}):e?(0,$.jsx)(`ul`,{className:`mlist`,children:e.map(e=>{let i=t[e.id],a=C(i,e.id===n),o=i?.finished?e.steps.length:i?.done.length??0;return(0,$.jsxs)(`li`,{className:`mitem is-${a}`,children:[(0,$.jsxs)(`div`,{className:`mitem-top`,children:[(0,$.jsx)(`h3`,{children:e.title}),(0,$.jsx)(`span`,{className:`mitem-status`,children:a===`done`?`Done`:a===`active`?`In progress`:a===`started`?`${o} of ${e.steps.length}`:`New`})]}),(0,$.jsx)(`p`,{className:`mitem-brief`,children:e.brief}),(0,$.jsxs)(`div`,{className:`mitem-foot`,children:[(0,$.jsxs)(`span`,{className:`mitem-giver`,children:[`From `,r(e.giver)]}),a===`active`?(0,$.jsx)(`button`,{type:`button`,className:`link-button`,onClick:c,children:`Stop`}):(0,$.jsx)(`button`,{type:`button`,className:`btn btn-small`,onClick:()=>s(e),children:a===`done`?`Play again`:a===`started`?`Continue`:`Start`})]})]},e.id)})}):(0,$.jsx)(`p`,{className:`mpanel-note`,children:`Loading missions…`}),(0,$.jsx)(`p`,{className:`mpanel-tip`,children:`You can also walk up to a person with a ! on their name.`})]})}function tc({mission:e,giver:t,switching:n,onAccept:r}){return(0,$.jsxs)(`div`,{className:`moffer`,children:[(0,$.jsxs)(`p`,{className:`mkicker`,children:[`Mission from `,t]}),(0,$.jsx)(`p`,{className:`moffer-title`,children:e.title}),(0,$.jsx)(`p`,{className:`moffer-brief`,children:e.brief}),(0,$.jsx)(`button`,{type:`button`,className:`btn btn-primary btn-small`,onClick:r,children:n?`Switch to this mission`:`Accept mission`})]})}function nc({mission:e,speechLang:t,showPinyin:n,onMore:r,onClose:i}){return(0,$.jsxs)(`section`,{className:`mdone`,role:`dialog`,"aria-label":`Mission complete`,children:[(0,$.jsx)(`p`,{className:`mkicker`,children:`Mission complete`}),(0,$.jsx)(`h2`,{className:`mdone-title`,children:e.title}),(0,$.jsx)(`p`,{className:`mdone-sub`,children:`Phrases to remember`}),(0,$.jsx)(Qs,{phrases:e.phrases,speechLang:t,showPinyin:n}),(0,$.jsxs)(`div`,{className:`mdone-actions`,children:[(0,$.jsx)(`button`,{type:`button`,className:`btn btn-primary`,onClick:r,children:`More missions`}),(0,$.jsx)(`button`,{type:`button`,className:`btn btn-quiet`,onClick:i,children:`Keep exploring`})]})]})}var rc={spanish:`Adiós`,chinese:`再见`},ic={spanish:`usted`,chinese:`您`},ac=(e,t)=>e.trim().toLowerCase()===t.trim().toLowerCase();function oc({talk:e,lang:t,speechLang:n,showPinyin:r,showEn:i,picked:a,answered:o,onToggleEn:s,onPick:c,onClose:l,askOpen:u,onAsk:d}){let{chat:f,label:p}=e,m=a===null?null:f.replies[a]??null,h={speechLang:n,showPinyin:r,showEn:i},g=!ac(p.text,e.name),_=r&&!!p.pinyin,v=i&&!ac(p.en,e.name);return(0,$.jsxs)(`section`,{className:`world-passer`,"aria-label":`Talking with ${e.name}`,children:[(0,$.jsxs)(`header`,{className:`passer-head`,children:[(0,$.jsx)(`p`,{className:`passer-name`,lang:n,children:e.name}),(g||_||v)&&(0,$.jsxs)(`p`,{className:`passer-label`,children:[g&&(0,$.jsx)(`span`,{lang:n,children:p.text}),_&&(0,$.jsx)(`span`,{className:`passer-pinyin`,children:p.pinyin}),v&&(0,$.jsx)(`span`,{className:`passer-en`,children:p.en})]}),e.formal&&!e.isAnimal&&(0,$.jsx)(`span`,{className:`passer-polite`,lang:n,title:t===`spanish`?`Talk to them with usted`:`Talk to them with 您`,children:ic[t]})]}),(0,$.jsxs)(`ol`,{className:`passer-log`,"aria-live":`polite`,children:[(0,$.jsx)(sc,{say:f.open,...h}),m&&(0,$.jsx)(sc,{say:m.say,me:!0,...h}),m&&o&&(0,$.jsx)(sc,{say:m.answer,...h})]}),a===null?(0,$.jsx)(`div`,{className:`passer-chips`,children:f.replies.map((e,t)=>(0,$.jsxs)(`button`,{type:`button`,className:`passer-chip`,onClick:()=>c(t),children:[(0,$.jsx)(`span`,{lang:n,children:e.say.text}),r&&e.say.pinyin&&(0,$.jsx)(`span`,{className:`passer-pinyin`,children:e.say.pinyin}),i&&(0,$.jsx)(`span`,{className:`passer-en`,children:e.say.en})]},t))}):o&&(0,$.jsx)(`div`,{className:`passer-chips`,children:(0,$.jsx)(`button`,{type:`button`,className:`passer-chip passer-bye`,lang:n,title:`Bye`,onClick:l,children:rc[t]})}),(0,$.jsxs)(`div`,{className:`passer-foot`,children:[(0,$.jsx)(`button`,{type:`button`,className:`link-button passer-en-toggle`,onClick:s,"aria-pressed":i,children:i?`Hide English`:`English`}),(0,$.jsx)(`button`,{type:`button`,className:u?`link-button talk-ask is-open`:`link-button talk-ask`,onClick:d,"aria-expanded":u,title:`Ask AndiBot about this chat. ${e.name} does not see it.`,children:`Ask AndiBot`})]}),(0,$.jsx)(`button`,{type:`button`,className:`world-close`,onClick:l,"aria-label":`Close`,children:`×`})]})}function sc({say:e,me:t,speechLang:n,showPinyin:r,showEn:i}){return(0,$.jsxs)(`li`,{className:t?`passer-line me`:`passer-line`,children:[(0,$.jsxs)(`p`,{className:e.action?`passer-text passer-action`:`passer-text`,lang:n,children:[e.text,!e.action&&(0,$.jsx)(g,{text:e.text,size:`s`})]}),r&&e.pinyin&&(0,$.jsx)(`p`,{className:`passer-pinyin`,children:e.pinyin}),i&&(0,$.jsx)(`p`,{className:`passer-en`,children:e.en})]})}function cc({panelRef:e,logRef:t,inputRef:n,name:r,solo:i=!1,turns:a,thinking:o,error:s,speechLang:c,showPinyin:l,starters:u,question:d,setQuestion:f,onAsk:p,onUse:m,onClear:h,onClose:_}){function v(e){e.preventDefault(),p(d)}return(0,$.jsxs)(`aside`,{className:i?`ask is-solo`:`ask`,ref:e,"aria-label":`Ask AndiBot`,children:[(0,$.jsxs)(`header`,{className:`talk-head`,children:[(0,$.jsxs)(`div`,{children:[(0,$.jsx)(`p`,{className:`talk-name`,children:`AndiBot`}),(0,$.jsxs)(`p`,{className:`talk-role`,children:[`Only you see this chat, not `,r,`.`]})]}),(0,$.jsxs)(`div`,{className:`talk-actions`,children:[a.length>0&&(0,$.jsx)(`button`,{type:`button`,className:`link-button talk-clear`,onClick:h,title:`Clear the questions`,children:`Clear`}),(0,$.jsxs)(`button`,{type:`button`,className:`link-button`,onClick:_,children:[`Close `,(0,$.jsx)(`kbd`,{children:`Esc`})]})]})]}),(0,$.jsxs)(`ol`,{className:`talk-log`,ref:t,children:[a.length===0&&!o&&(0,$.jsxs)(`li`,{className:`ask-empty`,children:[(0,$.jsx)(`p`,{children:i?`Ask about a word, a line, or which answer to pick.`:`Ask about a word, a correction, or what to say next.`}),(0,$.jsx)(`ul`,{className:`ask-starters`,children:u.map(e=>(0,$.jsx)(`li`,{children:(0,$.jsx)(`button`,{type:`button`,onClick:()=>p(e),children:e})},e))})]}),a.map((e,t)=>e.role===`user`?(0,$.jsx)(`li`,{className:`talk-you`,children:(0,$.jsxs)(`p`,{className:`talk-bubble`,children:[e.content,(t<a.length-1||!o)&&(0,$.jsx)(de,{})]})},t):(0,$.jsxs)(`li`,{className:`ask-answer`,children:[(0,$.jsx)(`p`,{className:`ask-text`,children:e.content}),e.phrases&&e.phrases.length>0&&(0,$.jsx)(`ul`,{className:`ask-phrases`,children:e.phrases.map(e=>(0,$.jsxs)(`li`,{children:[(0,$.jsxs)(`div`,{className:`ask-phrase-text`,children:[(0,$.jsx)(`span`,{lang:c,children:e.text}),(0,$.jsx)(g,{text:e.text,size:`s`}),l&&e.pinyin&&(0,$.jsx)(`span`,{className:`ask-phrase-pinyin`,children:e.pinyin}),e.english&&(0,$.jsx)(`span`,{className:`ask-phrase-en`,children:e.english})]}),m&&(0,$.jsx)(`button`,{type:`button`,className:`link-button`,onClick:()=>m(e),title:`Put it in your message to ${r}`,children:`Use`})]},e.text))})]},t)),o&&(0,$.jsx)(`li`,{className:`ask-answer`,"aria-label":`AndiBot is answering`,children:(0,$.jsxs)(`span`,{className:`dots`,"aria-hidden":`true`,children:[(0,$.jsx)(`i`,{}),(0,$.jsx)(`i`,{}),(0,$.jsx)(`i`,{})]})})]}),s&&(0,$.jsx)(`p`,{className:`ask-error`,role:`alert`,children:s}),(0,$.jsxs)(`form`,{className:`talk-form`,onSubmit:v,children:[(0,$.jsx)(O,{boxRef:n,value:d,onChange:f,placeholder:`Ask AndiBot anything`,"aria-label":`Your question for AndiBot`,maxLength:500,autoComplete:`off`,enterKeyHint:`send`}),(0,$.jsx)(`button`,{type:`submit`,className:`btn btn-primary btn-small`,disabled:!d.trim()||o,children:`Ask`})]})]})}function lc(){if(typeof window>`u`)return null;let e=window;return e.SpeechRecognition??e.webkitSpeechRecognition??null}var uc=lc()!==null,dc={"not-allowed":`Allow microphone access in the browser to speak.`,"service-not-allowed":`This browser does not allow voice input here. Try Chrome.`,"no-speech":`No speech heard. Click the microphone and try again.`,"audio-capture":`No microphone found.`,network:`Voice input needs an internet connection in this browser.`,"language-not-supported":`This browser cannot recognize this language.`};function fc(e,t){let n=lc();if(!n)return t.onError(`This browser does not support voice input. Try Chrome.`),t.onEnd(),()=>{};let r=new n;r.lang=e,r.interimResults=!0,r.continuous=!1,r.maxAlternatives=1;let i=``;r.onresult=e=>{let n=``,r=``;for(let t=0;t<e.results.length;t++){let i=e.results[t];i.isFinal?r+=i[0].transcript:n+=i[0].transcript}i=(r+n).trim(),t.onText(i,n===``)},r.onerror=e=>{e.error!==`aborted`&&t.onError(dc[e.error]??`Voice input stopped. Try again.`)},r.onend=()=>t.onEnd();try{r.start()}catch{t.onError(`Voice input could not start. Try again.`),t.onEnd()}return()=>r.stop()}var pc=x(l(),1),mc=e=>e!==void 0&&/\p{L}/u.test(e);function hc(e,t,n){let r=[];for(let i of[...t].sort((e,t)=>t.text.length-e.text.length)){if(!i.text)continue;let t=0;for(;;){let a=e.indexOf(i.text,t);if(a<0)break;let o=a+i.text.length,s=r.some(e=>a<e.end&&o>e.start),c=n&&(mc(e[a-1])||mc(e[o]));if(!s&&!c){r.push({start:a,end:o,note:i});break}t=a+1}}r.sort((e,t)=>e.start-t.start);let i=[],a=0;for(let t of r)t.start>a&&i.push({text:e.slice(a,t.start)}),i.push({text:e.slice(t.start,t.end),note:t.note}),a=t.end;return a<e.length&&i.push({text:e.slice(a)}),i}function gc({text:t,notes:n,speechLang:r,showPinyin:i}){let[a,o]=(0,X.useState)(null);if(!n?.length)return(0,$.jsx)($.Fragment,{children:t});let s=!r.startsWith(`zh`),c=(e,t)=>{let n=e.currentTarget.getBoundingClientRect(),r=Math.min(Math.max(n.left+n.width/2,120),window.innerWidth-120);o({text:t,x:r,y:n.top})},l=()=>o(null);return(0,$.jsxs)($.Fragment,{children:[a&&(0,pc.createPortal)((0,$.jsx)(`span`,{className:`gloss-tip`,role:`tooltip`,style:{left:a.x,top:a.y},children:a.text}),document.body),hc(t,n,s).map((t,n)=>{if(!t.note)return(0,$.jsx)(X.Fragment,{children:t.text},n);let a=i&&t.note.pinyin?`${t.note.pinyin} · ${t.note.english}`:t.note.english;return(0,$.jsx)(`button`,{type:`button`,className:`gloss`,"aria-label":`${t.text}: ${t.note.english}. Click to hear it.`,onClick:()=>e(t.text,r),onMouseEnter:e=>c(e,a),onFocus:e=>c(e,a),onMouseLeave:l,onBlur:l,children:t.text},n)})]})}function _c({panelRef:e,logRef:n,inputRef:i,person:a,turns:o,thinking:s,speechLang:c,langName:l,hasPinyin:u,offer:d,notices:f,ideas:p,message:m,setMessage:h,canSend:_,onSend:v,onLeave:y,onClear:b,rewound:x,onRewind:C,onUndoRewind:w,askOpen:T,onAsk:E}){let{settings:D}=t(),k=u&&D.showPinyin,[A,ee]=(0,X.useState)(()=>new Set),[M,te]=(0,X.useState)(!1),[ne,N]=(0,X.useState)(null),re=(0,X.useRef)(null);(0,X.useEffect)(()=>()=>re.current?.(),[]);let ie=-1;if(s){for(let e=o.length-1;e>=0;e--)if(o[e].who===`you`){ie=e;break}}function ae(){if(M){re.current?.();return}N(null),r()&&j(),te(!0);let e=m.trim()?`${m.trim()} `:``;re.current=fc(c,{onText:t=>h(e+t),onEnd:()=>{te(!1),re.current=null,i.current?.focus()},onError:N})}function oe(e){ee(t=>new Set([...t].filter(t=>t<e))),C(e)}function ce(e){e.preventDefault(),re.current?.(),v()}return(0,$.jsxs)(`aside`,{className:`talk`,ref:e,"aria-label":`Conversation with ${a.name}`,children:[(0,$.jsxs)(`header`,{className:`talk-head`,children:[(0,$.jsxs)(`div`,{children:[(0,$.jsxs)(`p`,{className:`talk-name`,lang:c,children:[a.name,k&&a.namePinyin&&(0,$.jsx)(`span`,{className:`talk-name-pinyin`,children:a.namePinyin})]}),(0,$.jsx)(`p`,{className:`talk-role`,children:a.role})]}),(0,$.jsxs)(`div`,{className:`talk-actions`,children:[(0,$.jsx)(`button`,{type:`button`,className:`link-button talk-clear`,onClick:b,title:`Start this conversation again`,children:`Clear chat`}),(0,$.jsxs)(`button`,{type:`button`,className:`link-button`,onClick:y,children:[`Leave `,(0,$.jsx)(`kbd`,{children:`Esc`})]})]})]}),(0,$.jsxs)(`ol`,{className:`talk-log`,ref:n,children:[o.map((e,t)=>e.who===`event`?(0,$.jsx)(`li`,{className:`talk-event is-${e.tone}`,children:e.text},t):e.who===`npc`?(0,$.jsxs)(`li`,{className:`talk-npc`,children:[(0,$.jsxs)(`p`,{className:`talk-text`,lang:c,children:[(0,$.jsx)(gc,{text:e.text,notes:e.gloss,speechLang:c,showPinyin:k}),(0,$.jsx)(g,{text:e.text,size:`s`,label:`Hear it again`})]}),k&&e.pinyin&&(0,$.jsx)(`p`,{className:`talk-pinyin`,children:e.pinyin}),A.has(t)?(0,$.jsx)(`p`,{className:`talk-en`,children:e.en}):(0,$.jsx)(`button`,{type:`button`,className:`link-button talk-en-toggle`,onClick:()=>ee(e=>new Set(e).add(t)),children:`English`})]},t):(0,$.jsxs)(`li`,{className:`talk-you`,children:[(0,$.jsxs)(`div`,{className:`talk-you-row`,children:[_&&(0,$.jsxs)(`button`,{type:`button`,className:e.fix?`talk-rewind is-shown`:`talk-rewind`,onClick:()=>oe(t),"aria-label":`Rewind to “${e.text}”`,title:`Go back to this message and change it. What came after it comes out.`,children:[(0,$.jsxs)(`svg`,{viewBox:`0 0 16 16`,width:`13`,height:`13`,"aria-hidden":`true`,children:[(0,$.jsx)(`path`,{d:`M4.5 5.5h5.25a3.25 3.25 0 0 1 0 6.5H6.5`,stroke:`currentColor`,strokeWidth:`1.6`,fill:`none`,strokeLinecap:`round`}),(0,$.jsx)(`path`,{d:`M6.75 3 4 5.5 6.75 8`,stroke:`currentColor`,strokeWidth:`1.6`,fill:`none`,strokeLinecap:`round`,strokeLinejoin:`round`})]}),`Rewind`]}),(0,$.jsxs)(`p`,{className:`talk-bubble`,lang:c,children:[e.text,t!==ie&&(0,$.jsx)(de,{})]})]}),e.fix&&(0,$.jsxs)(`div`,{className:`talk-fix`,children:[(0,$.jsxs)(`p`,{children:[(0,$.jsx)(`span`,{className:`talk-fix-label`,children:e.fix.type===`translation`?`In ${l}:`:`Better:`}),` `,(0,$.jsx)(`ins`,{lang:c,children:e.fix.better}),(0,$.jsx)(g,{text:e.fix.better,size:`s`})]}),k&&e.fix.pinyin&&(0,$.jsx)(`p`,{className:`talk-pinyin`,children:e.fix.pinyin}),e.fix.note&&(0,$.jsx)(`p`,{className:`talk-note`,children:e.fix.note})]})]},t)),s&&(0,$.jsx)(`li`,{className:`talk-npc`,"aria-label":`${a.name} is answering`,children:(0,$.jsxs)(`span`,{className:`dots`,"aria-hidden":`true`,children:[(0,$.jsx)(`i`,{}),(0,$.jsx)(`i`,{}),(0,$.jsx)(`i`,{})]})})]}),d,f,(0,$.jsxs)(`div`,{className:`talk-help`,children:[(0,$.jsxs)(`details`,{className:`talk-ideas`,children:[(0,$.jsx)(`summary`,{children:`Need ideas?`}),(0,$.jsx)(`ul`,{children:p.map(e=>(0,$.jsx)(`li`,{children:(0,$.jsxs)(`button`,{type:`button`,onClick:()=>{h(e.text),i.current?.focus()},children:[(0,$.jsx)(`span`,{lang:c,children:e.text}),k&&e.pinyin&&(0,$.jsx)(`span`,{className:`talk-idea-pinyin`,children:e.pinyin}),(0,$.jsx)(`span`,{className:`talk-idea-en`,children:e.english})]})},e.text))})]}),(0,$.jsx)(`button`,{type:`button`,className:T?`link-button talk-ask is-open`:`link-button talk-ask`,onClick:E,"aria-expanded":T,title:`Ask AndiBot about this chat. ${a.name} does not see it.`,children:`Ask AndiBot`})]}),x&&_&&(0,$.jsxs)(`div`,{className:`talk-rewound`,role:`status`,children:[(0,$.jsxs)(`div`,{className:`talk-rewound-body`,children:[(0,$.jsx)(`p`,{className:`talk-rewound-title`,children:`Change your message, then send it again.`}),x.fix&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(`p`,{className:`talk-rewound-fix`,children:[(0,$.jsx)(`span`,{className:`talk-fix-label`,children:x.fix.type===`translation`?`In ${l}:`:`Better:`}),` `,(0,$.jsx)(`ins`,{lang:c,children:x.fix.better})]}),k&&x.fix.pinyin&&(0,$.jsx)(`p`,{className:`talk-pinyin`,children:x.fix.pinyin}),x.fix.note&&(0,$.jsx)(`p`,{className:`talk-note`,children:x.fix.note})]})]}),(0,$.jsx)(`button`,{type:`button`,className:`link-button talk-rewound-undo`,onClick:w,title:`Put the conversation back as it was`,children:`Undo`})]}),(0,$.jsxs)(`form`,{className:`talk-form`,onSubmit:ce,children:[(0,$.jsx)(O,{boxRef:i,value:m,onChange:h,placeholder:M?`Listening…`:u?`Type in Chinese or pinyin`:`Say something in ${l}`,"aria-label":`Your message to ${a.name}`,maxLength:300,lang:c,autoComplete:`off`,enterKeyHint:`send`}),uc&&(0,$.jsx)(`button`,{type:`button`,className:M?`talk-mic is-on`:`talk-mic`,onClick:ae,"aria-pressed":M,"aria-label":M?`Stop listening`:`Speak in ${l}`,title:M?`Stop listening`:`Speak in ${l}`,children:(0,$.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`18`,height:`18`,"aria-hidden":`true`,children:[(0,$.jsx)(`rect`,{x:`9`,y:`3.5`,width:`6`,height:`11`,rx:`3`,fill:`currentColor`}),(0,$.jsx)(`path`,{d:`M6 11.5a6 6 0 0 0 12 0M12 17.5v3`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,fill:`none`})]})}),(0,$.jsx)(`button`,{type:`submit`,className:`btn btn-primary btn-small`,disabled:!m.trim()||!_,children:`Send`})]}),ne&&(0,$.jsx)(`p`,{className:`talk-mic-error`,children:ne}),(0,$.jsxs)(`div`,{className:`talk-foot`,children:[(0,$.jsxs)(`label`,{className:`select`,children:[(0,$.jsx)(`span`,{className:`sr-only`,children:`How hard people talk`}),(0,$.jsx)(`select`,{value:D.worldLevel,onChange:e=>pe({worldLevel:e.target.value}),children:Object.keys(se).map(e=>(0,$.jsx)(`option`,{value:e,children:se[e]},e))})]}),(0,$.jsxs)(`label`,{className:`toggle`,children:[(0,$.jsx)(`input`,{type:`checkbox`,checked:D.readAloud,onChange:e=>{!e.target.checked&&r()&&j(),pe({readAloud:e.target.checked})}}),(0,$.jsx)(`span`,{children:`Read aloud`})]}),(0,$.jsx)(S,{}),(0,$.jsxs)(`label`,{className:`toggle`,title:`Passers-by, pets, birds and traffic`,children:[(0,$.jsx)(`input`,{type:`checkbox`,checked:D.streetLife,onChange:e=>pe({streetLife:e.target.checked})}),(0,$.jsx)(`span`,{children:`People in the streets`})]}),(0,$.jsx)(fe,{})]})]})}var vc={spanish:`#1e4fd8`,chinese:`#c6351d`},yc=!1,bc={spanish:[{text:`¡Hola! ¿Qué tal?`,pinyin:``,english:`Hi! How are you?`},{text:`Me llamo Andi.`,pinyin:``,english:`My name is Andi.`},{text:`Sí, gracias.`,pinyin:``,english:`Yes, thank you.`}],chinese:[{text:`你好！`,pinyin:`Nǐ hǎo!`,english:`Hello!`},{text:`我叫Andi。`,pinyin:`Wǒ jiào Andi.`,english:`My name is Andi.`},{text:`好的，谢谢。`,pinyin:`Hǎo de, xièxie.`,english:`Okay, thank you.`}]},xc=e=>e instanceof HTMLElement&&(e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName)),Sc=e=>Math.min(6,Math.max(1.5,e.length/14));function Cc(){if(!document.fonts?.load)return Promise.resolve();let e=[document.fonts.load(`600 64px ${Pt}`),document.fonts.load(`600 64px ${gt}`,sn)];return Promise.race([Promise.all(e).then(()=>void 0),new Promise(e=>setTimeout(e,2500))]).catch(()=>void 0)}function wc(){let e=_(),{scene:t}=b();return te(t)?(0,$.jsx)(Tc,{sceneId:t}):(0,$.jsx)(s,{to:`/${e.id}/world/house`,replace:!0})}function Tc({sceneId:r}){let i=_(),s=v(),l=t(),{settings:b}=l,x=l[i.id],{status:S,refresh:C}=ue(),O=ne[i.id][r],{missions:te,error:ie,retry:se}=N(i.id),de=(0,X.useRef)(null),fe=(0,X.useRef)(null),me=(0,X.useRef)(null),P=(0,X.useRef)(null),F=(0,X.useRef)(null),[he,I]=(0,X.useState)(!1),[L,ge]=(0,X.useState)(null),_e=L===`${i.id}:${r}`,ve=(0,X.useRef)(``),[ye,be]=(0,X.useState)(null),[xe,Se]=o(),R=xe.get(`con`),[z,Ce]=(0,X.useState)(null),[we,Te]=(0,X.useState)(null),[Ee,B]=(0,X.useState)(!yc),[De,Oe]=(0,X.useState)(``),[ke,V]=(0,X.useState)(null),[Ae,je]=(0,X.useState)(null),[H,U]=(0,X.useState)(``),[Me,Ne]=(0,X.useState)(!1),[Pe,Fe]=(0,X.useState)(null),[Ie,Le]=(0,X.useState)(null),[Re,ze]=(0,X.useState)(0),[Be,W]=(0,X.useState)(null),[,Ve]=(0,X.useReducer)(e=>e+1,0),[G,He]=(0,X.useState)(null),[Ue,We]=(0,X.useState)(!1),[Ge,Ke]=(0,X.useState)([]),qe=(0,X.useRef)(0),Je=(0,X.useRef)(0),Ye=(0,X.useRef)(0),[Xe,K]=(0,X.useState)(!1),[Ze,Qe]=(0,X.useState)(``),[$e,et]=(0,X.useState)(null),[tt,nt]=(0,X.useState)(null),rt=(0,X.useRef)(null),it=(0,X.useRef)(null),at=(0,X.useRef)(null),ot=(0,X.useRef)(0),st=typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches,ct=e=>`${i.id}:${r}:${e}`,lt=z?O[z]:null,ut=z?M(ct(z)):[],dt=e=>`${i.id}:${r}:passer:${e}`,ft=z?ct(z):G?dt(G.id):null,pt=ft?T(ft):[],mt=we?i.vocab.find(e=>e.id===we):void 0,ht=i.hasPinyin&&b.showPinyin,gt=()=>a().settings.readAloud,_t=(0,X.useMemo)(()=>te?.filter(e=>e.scene===r)??null,[te,r]),vt=te?.find(e=>e.id===x.activeMission)??null,yt=vt?x.missions[vt.id]:void 0,bt=vt&&vt.scene===r?vt:null,xt=_t?.filter(e=>x.missions[e.id]?.finished).length??0,St=e=>_t?.find(t=>t.giver===e&&!x.missions[t.id]?.finished),Ct=()=>{let e=a()[i.id].activeMission;return te?.find(t=>t.id===e)??null};function wt(e){Le({id:Date.now(),text:e})}(0,X.useEffect)(()=>{if(!Ie)return;let e=setTimeout(()=>Le(null),2800);return()=>clearTimeout(e)},[Ie]);function Tt(e,t){return e.giver!==t||e.scene!==r||a()[i.id].missions[e.id]?.introduced?null:(c(i.id,e.id),oe(ct(t),{who:`event`,tone:`start`,text:`Mission: ${e.title}`},{who:`npc`,text:e.intro.text,pinyin:e.intro.pinyin||void 0,en:e.intro.en}),e.intro.text)}function Et(t){if(u(i.id,t.id),Ne(!1),Fe(null),z&&z===t.giver&&t.scene===r){let n=Tt(t,z);n&&(gt()&&e(n,i.speechLang),F.current?.npcSpeak(z,2.5),F.current?.gesture(z,`nod`)),Ve(),P.current?.focus()}else t.scene===r?(wt(`Mission started. Go and talk to ${O[t.giver]?.name??`them`}.`),F.current?.focus()):wt(`Mission started. It is at ${ae[t.scene]?.label??t.scene}.`)}function Dt(e,t,n){let{added:r,finished:a}=m(i.id,e.id,t,e.steps.map(e=>e.id));if(!r.length)return;let o=r.map(t=>({who:`event`,tone:`step`,text:`✓ ${e.steps.find(e=>e.id===t)?.text??t}`}));a&&o.push({who:`event`,tone:`done`,text:`Mission complete: ${e.title}`}),n&&oe(n,...o),wt(a?`Mission complete: ${e.title}`:o.map(e=>e.text).join(`   `)),a&&Fe(e),Ve()}let Ot=(0,X.useRef)({interact:e=>{},walkAway:()=>{},heard:e=>{}});Ot.current.interact=e=>{if(!_e)return;if(e.kind===`passer`){let t=F.current?.passerTalk(e.id);if(!t)return;Ke([]),Ce(null),Te(null),He(n=>n?.id===e.id?n:{id:e.id,talk:t,picked:null,answered:!1});return}if(Ke([]),He(null),e.kind===`npc`){Te(null),Ce(e.id);return}Ce(null),Te(e.id);let t=Ct();if(t&&t.scene===r){let n=t.steps.find(t=>t.thing===e.id);n&&Dt(t,[n.id],null)}},Ot.current.walkAway=()=>{Ce(null),Te(null),He(null)},Ot.current.heard=t=>{if(!_e||(z||G)&&t.id!==G?.id||we&&t.kind!==`call`)return;let n={key:++qe.current,line:t};Ke(e=>[...e.filter(e=>e.line.id!==t.id).slice(-1),n]),t.kind===`call`&&!t.line.action&&gt()&&e(t.line.text,i.speechLang)},(0,X.useEffect)(()=>{let e=de.current;if(!e)return;let t;try{t=new Ks(e,{onNear:be,onInteract:e=>Ot.current.interact(e),onWalkAway:()=>Ot.current.walkAway(),onMove:()=>{},onHeard:e=>Ot.current.heard(e)})}catch{I(!0);return}return F.current=t,()=>{t.dispose(),F.current=null,j()}},[]),(0,X.useEffect)(()=>{let e=!1;return ve.current&&p()&&j(),ve.current=`${i.id}:${r}`,ge(null),Ce(null),Te(null),be(null),He(null),Ke([]),Cc().then(()=>{let t=F.current;!e&&t&&(t.load({def:ln[r],lang:i.id,speechLang:i.speechLang,accent:vc[i.id],playerLook:A(vc[i.id]),npcs:Object.entries(ne[i.id][r]).map(([e,t])=>({id:e,name:t.name,look:t.look})),things:i.vocab.map(e=>({id:e.id,label:e.term})),ambient:a().settings.streetLife?k[r]:null}),t.focus(),Ke([]),be(null),ge(`${i.id}:${r}`))}),()=>{e=!0}},[r,i]),(0,X.useEffect)(()=>{_e&&R&&(Se(e=>(e.delete(`con`),e),{replace:!0}),O[R]?F.current?.goTo({kind:`npc`,id:R}):F.current?.hasPasser(R)?F.current.goTo({kind:`passer`,id:R}):!a().settings.streetLife&&k[r].directorio.some(e=>e.id===R)&&wt(`People in the streets are off. Turn them on at the bottom of any conversation.`))},[_e,R]);let kt=(0,X.useRef)(b.streetLife);(0,X.useEffect)(()=>{if(!_e)return;let e=F.current;e?.setStreetLife(b.streetLife),b.streetLife?!kt.current&&e&&!e.hasStreets()&&wt(`People come back to the streets the next time this place loads.`):(He(null),Ke([])),kt.current=b.streetLife},[_e,b.streetLife]);let At=(0,X.useMemo)(()=>{let e={};for(let t of Object.keys(O)){if(bt){let n=bt.steps.some(e=>e.npc===t&&!yt?.done.includes(e.id)),r=bt.giver===t&&!yt?.introduced;if(n||r){e[t]=`goal`;continue}}let n=St(t);n&&n.id!==x.activeMission&&(e[t]=`offer`)}return{npcs:e,things:bt?.steps.filter(e=>e.thing&&!yt?.done.includes(e.id)).map(e=>e.thing)??[]}},[O,bt,yt,_t,x.activeMission,x.missions]);(0,X.useEffect)(()=>{_e&&F.current?.setMarks(At.npcs,At.things)},[_e,At]);let jt=(0,X.useRef)(null);(0,X.useEffect)(()=>{if(z&&!O[z]){Ce(null);return}let t=F.current;if(t?.setTalking(z),je(null),jt.current&&jt.current!==z&&t?.gesture(jt.current,`wave`),jt.current=z,!z)return;let n=ct(z),r=O[z],a=[];ce(n)||(oe(n,{who:`npc`,...r.greeting}),a.push(r.greeting.text));let o=Ct();if(o){let e=Tt(o,z);e&&a.push(e)}a.length&&(gt()&&e(a.join(` `),i.speechLang),t?.npcSpeak(z,2.5),Ve()),yc=!0,B(!1),requestAnimationFrame(()=>P.current?.focus({preventScroll:!0}))},[z]);let Mt=(0,X.useRef)(null);(0,X.useEffect)(()=>{let t=F.current,n=G?.id??null,r=Mt.current;if(r===n||(Mt.current=n,clearTimeout(Je.current),clearInterval(Ye.current),r&&t?.endPasser(r),!G))return;let{open:a}=G.talk.chat;gt()&&!a.action&&e(a.text,i.speechLang),yc=!0,B(!1)},[G?.id]),(0,X.useEffect)(()=>()=>{clearTimeout(Je.current),clearInterval(Ye.current)},[]);function Nt(t){let n=G,r=n?.talk.chat.replies[t];n&&r&&n.picked===null&&(He({...n,picked:t}),gt()&&!r.say.action&&e(r.say.text,i.speechLang),clearTimeout(Je.current),Je.current=window.setTimeout(()=>{He(e=>e&&e.id===n.id&&e.picked===t?{...e,answered:!0}:e),F.current?.passerSpeak(n.id,Sc(r.answer.text),r.gesture,r.answer),gt()&&!r.answer.action&&Pt(r.answer.text)},600))}function Pt(t){clearInterval(Ye.current);let n=0;Ye.current=window.setInterval(()=>{n+=150,ee()&&n<8e3||(clearInterval(Ye.current),e(t,i.speechLang))},150)}function q(){He(null),F.current?.focus()}let Ft=(0,X.useCallback)(e=>Ke(t=>t.filter(t=>t.key!==e)),[]);function It(e){F.current?.goTo({kind:`passer`,id:e}),F.current?.focus()}(0,X.useEffect)(()=>{if(F.current?.setLooking(we),we){let t=i.vocab.find(e=>e.id===we);t&&e(t.term,i.speechLang)}},[we,i]),(0,X.useLayoutEffect)(()=>{let e=F.current;if(!e)return;let t=z?fe.current:G&&Xe?rt.current:null;if(!t){e.setInset(0,0);return}let n=z&&Xe?rt.current:null,r=()=>{if(!t.isConnected)return;let r=matchMedia(`(max-width: 860px)`).matches,i=t.getBoundingClientRect(),a=n?.isConnected?n.getBoundingClientRect():null,o=a&&a.width>0&&a.left<i.left?i.right-a.left:i.width;e.setInset(r?0:o+16,r?i.height:0)};r();let i=new ResizeObserver(r);return i.observe(t),n&&i.observe(n),()=>i.disconnect()},[z,Re,Xe,G?.id]),(0,X.useEffect)(()=>{me.current?.scrollTo({top:me.current.scrollHeight,behavior:`smooth`})},[ut.length,ke,z]),(0,X.useEffect)(()=>{it.current?.scrollTo({top:it.current.scrollHeight,behavior:`smooth`})},[pt.length,$e,Xe,ft]),(0,X.useLayoutEffect)(()=>{K(!1),nt(null),W(null),!z&&G&&(ot.current++,E(dt(G.id),[]))},[z,G?.id]);function Lt(){z?P.current?.focus({preventScroll:!0}):F.current?.focus()}(0,X.useEffect)(()=>{let e=e=>{if(e.key===`Escape`){if(Pe)Fe(null);else if(Me)Ne(!1);else if((z||G)&&Xe){K(!1),Lt();return}else if(z||we||G)Ce(null),Te(null),He(null);else return;F.current?.focus()}else e.code!==`KeyM`||xc(e.target)||e.metaKey||e.ctrlKey||e.altKey||Ne(e=>!e)};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[z,we,G,Me,Pe,Xe]);function Rt(){Xe?(K(!1),Lt()):(K(!0),requestAnimationFrame(()=>at.current?.focus({preventScroll:!0})))}function J(){if(z){let e=M(ct(z)).slice(-16).flatMap(e=>e.who===`npc`?[{who:`npc`,text:e.text,en:e.en}]:e.who===`you`?[{who:`you`,text:e.text,better:e.fix?.better,note:e.fix?.note}]:[]);return{npc:z,conversation:e}}if(!G)return null;let{talk:e}=G,t=G.picked===null?null:e.chat.replies[G.picked]??null,n=[{who:`npc`,text:e.chat.open.text,en:e.chat.open.en}];t&&n.push({who:`you`,text:t.say.text}),t&&G.answered&&n.push({who:`npc`,text:t.answer.text,en:t.answer.en});let r=[e.label.text,e.label.en].filter((t,n,r)=>t&&t!==e.name&&r.indexOf(t)===n).join(` · `);return{passer:{name:e.name,label:r,formal:e.formal&&!e.isAnimal,choices:e.chat.replies.map(e=>({text:e.say.text,en:e.say.en}))},conversation:n}}async function zt(e){let t=e.trim(),n=J();if(!t||!ft||!n||$e)return;let o=ft,s=ot.current,c=T(o).map(({role:e,content:t})=>({role:e,content:t})),l={role:`user`,content:t};E(o,[...T(o),l]),Qe(``),nt(null),et(o),Ve();let u=Ct(),p=u?a()[i.id].missions[u.id]:void 0,m=u&&u.scene===r?{id:u.id,done:p?.done??[]}:void 0;try{let e=await f.worldHelp({language:i.id,scene:r,level:b.worldLevel,...n,history:c,question:t,mission:m});if(s!==ot.current)return;E(o,[...T(o),{role:`assistant`,content:e.answer,phrases:e.phrases}])}catch(e){if(s!==ot.current)return;E(o,T(o).filter(e=>e!==l)),Qe(e=>e||t),nt(e instanceof d?e.message:String(e))}finally{et(e=>e===o?null:e),Ve()}}function Y(){ft&&(ot.current++,E(ft,[]),et(null),nt(null),Ve(),at.current?.focus({preventScroll:!0}))}function Bt(e){Oe(e.text),matchMedia(`(max-width: 1180px)`).matches&&K(!1),requestAnimationFrame(()=>P.current?.focus({preventScroll:!0}))}function Vt(){if(!z&&G){let{talk:e}=G,t=i.id===`chinese`?`您`:`usted`;return[`What did ${e.name} just say?`,G.picked===null?`Which answer fits best, and why?`:`What does my answer mean?`,e.formal&&!e.isAnimal?`Why do I use ${t} here?`:`How do I say goodbye?`]}let e=lt?.name??`they`,t=[`What did ${e} just say?`,`What should I say next?`];return[...ut].reverse().find(e=>e.who===`you`&&e.fix?.type===`fix`)?t.push(`Why was my sentence corrected?`):t.push(`How do I say "thank you very much" to ${e}?`),t}function Ht(){Ce(null),Te(null),F.current?.focus()}function Ut(){z&&(D(ct(z),[{who:`npc`,...O[z].greeting}]),W(null),ze(e=>e+1),Ve())}function Wt(e){if(!z||ke)return;let t=ct(z),n=M(t),r=n[e];if(r?.who!==`you`)return;let i=Be?.key===t?Be:null;W({key:t,removed:[...n.slice(e),...i?.removed??[]],draft:i?i.draft:De,fix:r.fix}),D(t,n.slice(0,e)),Oe(r.text),je(null),j(),Ve(),requestAnimationFrame(()=>{let e=P.current;e&&(e.focus({preventScroll:!0}),e.setSelectionRange(e.value.length,e.value.length))})}function Gt(){Be&&!ke&&(D(Be.key,[...M(Be.key),...Be.removed]),Oe(Be.draft),W(null),Ve(),P.current?.focus({preventScroll:!0}))}async function Kt(){let t=De.trim();if(!t||!z||ke)return;let n=z,o=ct(n),s=ve.current,c=M(o).filter(e=>e.who!==`event`).map(e=>({role:e.who===`npc`?`assistant`:`user`,content:e.text})),l={who:`you`,text:t};oe(o,l),Oe(``),je(null),V(n),F.current?.setThinking(n),Ve();let u=Ct(),p=u?a()[i.id].missions[u.id]:void 0,m=u&&u.scene===r&&u.steps.some(e=>e.npc===n)?{id:u.id,done:p?.done??[]}:void 0;try{let a=await f.npc({language:i.id,scene:r,npc:n,level:b.worldLevel,history:c,message:t,mission:m}),d={who:`you`,text:t,fix:a.feedbackType!==`none`&&a.better?{type:a.feedbackType,better:a.better,pinyin:a.betterPinyin,note:a.note}:void 0};D(o,[...M(o).map(e=>e===l?d:e),{who:`npc`,text:a.reply,pinyin:a.replyPinyin||void 0,en:a.replyEnglish,gloss:a.glossary,suggestions:a.suggestions}]),W(e=>e?.key===o?null:e),ve.current===s&&(F.current?.npcSpeak(n,Math.min(6,Math.max(1.5,a.reply.length/14))),a.emote!==`none`&&F.current?.gesture(n,a.emote),F.current&&gt()&&e(a.reply,i.speechLang)),u&&m&&a.completed.length&&Dt(u,a.completed,o)}catch(e){D(o,M(o).filter(e=>e!==l)),Oe(e=>e||t),je(e instanceof d?e:new d(String(e)))}finally{V(null),F.current?.setThinking(null),Ve()}}let qt=z?St(z):void 0,Jt=qt&&qt.id!==x.activeMission&&At.npcs[z]!==`goal`?qt:void 0,Yt=bt&&z&&(bt.giver===z||bt.steps.some(e=>e.npc===z))?bt:null,Xt=[...ut].reverse().find(e=>e.who===`npc`),Zt=Xt?.who===`npc`&&Xt.suggestions?.length?Xt.suggestions:Yt?Yt.phrases.map(e=>({text:e.text,pinyin:e.pinyin,english:e.en})):bc[i.id],Qt=ye?.kind===`npc`?O[ye.id]:null,$t=ye?.kind===`npc`&&At.npcs[ye.id]===`offer`,en=ye?.kind===`passer`?F.current?.passerInfo(ye.id)??null:null,tn=_e&&ye&&!G&&(ye.kind!==`npc`||ye.id!==z)&&(ye.kind!==`thing`||ye.id!==we)&&!(ye.kind===`passer`&&!en),nn=Ee&&_e&&!z&&!Me,rn=S.state===`no-key`||S.state===`offline`,an=e=>ae[e]?.label??e,on=(0,$.jsxs)($.Fragment,{children:[S.state===`pages`&&(0,$.jsx)(`p`,{className:`notice talk-notice`,children:`People need AndiBot to talk back, and it isn't on this site yet. Neighbors in the street and the word dots work.`}),rn&&(0,$.jsxs)(`p`,{className:`notice talk-notice`,children:[S.state===`no-key`?(0,$.jsxs)($.Fragment,{children:[`People need AndiBot to talk back. Add `,(0,$.jsx)(`code`,{children:`ANTHROPIC_API_KEY`}),` to `,(0,$.jsx)(`code`,{children:`.env`}),` and restart the server, then`,` `]}):(0,$.jsxs)($.Fragment,{children:[`The AndiBot server isn't running. Start it with `,(0,$.jsx)(`code`,{children:`npm run dev`}),`, then`,` `]}),(0,$.jsx)(`button`,{type:`button`,className:`link-button`,onClick:C,children:`check again`}),`.`]}),Ae&&(Ae.code!==`no_key`||S.state!==`no-key`)&&(0,$.jsxs)(`div`,{className:`notice notice-error talk-notice`,role:`alert`,children:[Ae.message,Ae.code===`access_code`&&(0,$.jsxs)(`form`,{className:`inline-form`,onSubmit:e=>{e.preventDefault(),pe({accessCode:H.trim()}),je(null)},children:[(0,$.jsx)(`input`,{type:`password`,value:H,onChange:e=>U(e.target.value),placeholder:`Access code`,"aria-label":`Access code`}),(0,$.jsx)(`button`,{type:`submit`,className:`btn btn-primary btn-small`,children:`Save code`})]})]})]});return(0,$.jsxs)(`div`,{className:z?`world is-talking`:G&&Xe?`world is-asking`:`world`,"data-scene":r,children:[(0,$.jsxs)(`h1`,{className:`sr-only`,children:[`World: `,ae[r].label]}),(0,$.jsx)(`div`,{className:`world-stage`,ref:de}),he&&(0,$.jsx)(`div`,{className:`world-fail`,children:(0,$.jsx)(`p`,{children:`This browser could not start 3D graphics. Try a recent version of Chrome, Safari, Firefox or Edge.`})}),!_e&&!he&&(0,$.jsx)(`p`,{className:`world-loading`,children:`Loading the world…`}),(0,$.jsxs)(`div`,{className:`world-left`,children:[(0,$.jsxs)(`div`,{className:`world-bar`,children:[(0,$.jsx)(w,{label:`Place`,value:r,onChange:e=>s(`/${i.id}/world/${e}`),options:re.map(e=>({value:e,label:ae[e].label}))}),(0,$.jsx)(`span`,{className:`world-place`,lang:i.speechLang,children:ae[r].place[i.id]}),(0,$.jsxs)(`button`,{type:`button`,className:Me?`world-missions-btn is-open`:`world-missions-btn`,onClick:()=>Ne(e=>!e),"aria-expanded":Me,title:`Missions (M)`,children:[`Missions`,_t&&(0,$.jsxs)(`span`,{className:`world-missions-count`,children:[xt,`/`,_t.length]})]}),i.id===`spanish`&&(0,$.jsx)(y,{to:`/spanish/personajes`,className:`world-cast-link`,lang:`es`,title:`Quién es quién y dónde encontrarlo`,children:`Personajes`})]}),Me?(0,$.jsx)(ec,{missions:_t,records:x.missions,activeId:x.activeMission,giverName:e=>O[e]?.name??e,placeLabel:ae[r].label,error:ie,onRetry:se,onStart:Et,onStop:()=>h(i.id),onClose:()=>{Ne(!1),F.current?.focus()}}):vt&&(0,$.jsx)($s,{mission:vt,record:yt,here:vt.scene===r,placeLabel:an(vt.scene),findWord:e=>i.vocab.find(t=>t.id===e),speechLang:i.speechLang,showPinyin:ht,onGo:()=>s(`/${i.id}/world/${vt.scene}`),onStop:()=>h(i.id),onPhrase:z?e=>{Oe(e),P.current?.focus()}:void 0})]}),Ie&&(0,$.jsx)(`p`,{className:`world-toast`,role:`status`,children:Ie.text},Ie.id),nn&&(0,$.jsxs)(`div`,{className:`world-hint`,children:[(0,$.jsx)(`p`,{children:st?`Tap where you want to go. Drag to look around. Tap a person to talk, or a dot to learn a word.`:`Walk with W A S D or the arrow keys, or click where you want to go. Drag to look around. Click a person to talk, or a dot to learn a word. Press M for missions.`}),(0,$.jsx)(`button`,{type:`button`,className:`link-button`,onClick:()=>{yc=!0,B(!1),F.current?.focus()},children:`Got it`})]}),tn&&(0,$.jsxs)(`button`,{type:`button`,className:`world-prompt`,onClick:()=>F.current?.interactNearest(),children:[Qt?(0,$.jsxs)($.Fragment,{children:[`Talk to `,(0,$.jsx)(`span`,{lang:i.speechLang,children:Qt.name}),$t&&(0,$.jsx)(`span`,{className:`world-prompt-tag`,children:`Mission`})]}):en?(0,$.jsxs)($.Fragment,{children:[en.isAnimal?`Say hi to`:`Talk to`,` `,(0,$.jsx)(`span`,{lang:i.speechLang,children:en.name})]}):`What is this?`,!st&&(0,$.jsx)(`kbd`,{children:`E`})]}),mt&&!z&&(0,$.jsxs)(`section`,{className:`world-card`,"aria-label":`Word: ${mt.en}`,children:[(0,$.jsx)(`span`,{className:`world-card-pic`,"aria-hidden":`true`,children:(0,$.jsx)(le,{pic:mt.emoji})}),(0,$.jsxs)(`div`,{className:`world-card-body`,children:[(0,$.jsxs)(`p`,{className:`world-card-term`,children:[(0,$.jsx)(n,{item:mt,size:`l`}),(0,$.jsx)(g,{text:mt.term})]}),(0,$.jsx)(`p`,{className:`world-card-en`,children:mt.en}),mt.note&&(0,$.jsx)(`p`,{className:`world-card-note`,children:mt.note})]}),(0,$.jsx)(`button`,{type:`button`,className:`world-close`,onClick:Ht,"aria-label":`Close`,children:`×`})]}),G&&!z&&(0,$.jsx)(oc,{talk:G.talk,lang:i.id,speechLang:i.speechLang,showPinyin:ht,showEn:Ue,picked:G.picked,answered:G.answered,onToggleEn:()=>We(e=>!e),onPick:Nt,onClose:q,askOpen:Xe,onAsk:Rt},G.id),(0,$.jsx)(Xs,{items:Ge,lang:i.id,speechLang:i.speechLang,showPinyin:ht,className:mt&&!z?`is-over-card`:nn?`is-raised`:void 0,onAnswer:It,onDone:Ft}),Pe&&(0,$.jsx)(nc,{mission:Pe,speechLang:i.speechLang,showPinyin:ht,onMore:()=>{Fe(null),Ne(!0)},onClose:()=>{Fe(null),F.current?.focus()}}),lt&&z&&(0,$.jsx)(_c,{panelRef:fe,logRef:me,inputRef:P,person:lt,turns:ut,thinking:ke===z,speechLang:i.speechLang,langName:i.englishName,hasPinyin:i.hasPinyin,offer:Jt?(0,$.jsx)(tc,{mission:Jt,giver:lt.name,switching:!!x.activeMission,onAccept:()=>Et(Jt)}):null,notices:on,ideas:Zt,message:De,setMessage:Oe,canSend:ke===null,onSend:Kt,onLeave:Ht,onClear:Ut,rewound:Be&&Be.key===ct(z)?Be:null,onRewind:Wt,onUndoRewind:Gt,askOpen:Xe,onAsk:Rt},`${z}:${Re}`),Xe&&ft&&(lt||G)&&(0,$.jsx)(cc,{panelRef:rt,logRef:it,inputRef:at,name:lt?.name??G?.talk.name??``,solo:!z,turns:pt,thinking:$e===ft,error:tt,speechLang:i.speechLang,showPinyin:ht,starters:Vt(),question:Ze,setQuestion:Qe,onAsk:zt,onUse:z?Bt:void 0,onClear:Y,onClose:Rt}),(0,$.jsx)(`p`,{className:`sr-only`,role:`status`,children:z&&ke===z?`${lt?.name} is answering`:ft&&$e===ft?`AndiBot is answering`:G&&!z?(0,$.jsxs)(`span`,{lang:i.speechLang,children:[G.talk.name,`: `,G.talk.chat.open.text]}):``})]})}export{wc as default};