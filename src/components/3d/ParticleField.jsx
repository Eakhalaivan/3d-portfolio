import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../../store'

const vertexShader = `
  uniform float uTime;
  uniform vec3 uPointer;
  uniform float uScroll;
  
  attribute float size;
  attribute vec3 color;
  
  varying vec3 vColor;
  
  // Simplex 3D Noise
  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
  
  float snoise(vec3 v){ 
    const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
    const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
  
    // First corner
    vec3 i  = floor(v + dot(v, C.yyy) );
    vec3 x0 = v - i + dot(i, C.xxx) ;
  
    // Other corners
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min( g.xyz, l.zxy );
    vec3 i2 = max( g.xyz, l.zxy );
  
    vec3 x1 = x0 - i1 + 1.0 * C.xxx;
    vec3 x2 = x0 - i2 + 2.0 * C.xxx;
    vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
  
    // Permutations
    i = mod(i, 289.0 ); 
    vec4 p = permute( permute( permute( 
               i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
             + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
             + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
  
    // Gradients
    float n_ = 0.142857142857; // 1.0/7.0
    vec3  ns = n_ * D.wyz - D.xzx;
  
    vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
  
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_ );
  
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
  
    vec4 b0 = vec4( x.xy, y.xy );
    vec4 b1 = vec4( x.zw, y.zw );
  
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
  
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
  
    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);
  
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;
  
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                  dot(p2,x2), dot(p3,x3) ) );
  }

  void main() {
    vColor = color;
    vec3 pos = position;
    
    // Noise displacement
    float noiseFreq = 0.5;
    float noiseAmp = 1.5;
    vec3 noisePos = vec3(pos.x * noiseFreq + uTime, pos.y * noiseFreq, pos.z * noiseFreq);
    pos.x += snoise(noisePos) * noiseAmp;
    pos.y += snoise(noisePos + vec3(43.2)) * noiseAmp;
    pos.z += snoise(noisePos + vec3(12.4)) * noiseAmp;

    // Pointer repulsion
    float dist = distance(pos, uPointer);
    if(dist < 5.0) {
      vec3 dir = normalize(pos - uPointer);
      pos += dir * (5.0 - dist) * 0.5;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = size * (30.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const fragmentShader = `
  varying vec3 vColor;
  
  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    if (d > 0.5) discard;
    
    // Soft particle edge
    float alpha = smoothstep(0.5, 0.1, d);
    gl_FragColor = vec4(vColor, alpha * 0.8);
  }
`

export default function ParticleField({ count = 3000 }) {
  const pointsRef = useRef()
  const pointerPosition = useStore((state) => state.pointerPosition)
  
  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const siz = new Float32Array(count)
    
    const colorA = new THREE.Color('#ec4899') // Pink
    const colorB = new THREE.Color('#8b5cf6') // Purple
    const colorC = new THREE.Color('#3b82f6') // Blue
    const tempColor = new THREE.Color()

    for (let i = 0; i < count; i++) {
      // Random spread
      pos[i * 3] = (Math.random() - 0.5) * 40
      pos[i * 3 + 1] = (Math.random() - 0.5) * 40
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40

      // Mix colors
      const r = Math.random()
      if (r < 0.33) tempColor.copy(colorA)
      else if (r < 0.66) tempColor.copy(colorB)
      else tempColor.copy(colorC)
      
      tempColor.toArray(col, i * 3)
      siz[i] = Math.random() * 2.0 + 0.5
    }
    return [pos, col, siz]
  }, [count])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector3() },
    uScroll: { value: 0 }
  }), [])

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.material.uniforms.uTime.value += delta * 0.5
      
      // Update pointer intersection in world space
      // For simplicity, we just map normalized mouse to a plane
      const vec = new THREE.Vector3(
        (pointerPosition.x / window.innerWidth) * 2 - 1,
        -(pointerPosition.y / window.innerHeight) * 2 + 1,
        0
      )
      vec.unproject(state.camera)
      vec.sub(state.camera.position).normalize()
      const distance = -state.camera.position.z / vec.z
      const pos = new THREE.Vector3().copy(state.camera.position).add(vec.multiplyScalar(distance))
      
      pointsRef.current.material.uniforms.uPointer.value.lerp(pos, 0.1)
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={sizes.length}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
