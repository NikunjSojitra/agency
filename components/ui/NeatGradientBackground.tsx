"use client"

import { useEffect, useRef } from "react"
import { NeatGradient } from "@firecms/neat"

const gradientConfig = {
colors: [
  { color: '#fff0d1', enabled: true },   // 100% opacity
  { color: '#fff0d1cc', enabled: true }, // 80% opacity
  { color: '#fff0d199', enabled: true }, // 60% opacity
  { color: '#fff0d166', enabled: true }, // 40% opacity
  { color: '#fff0d133', enabled: true }, // 20% opacity
],
  speed: 7,
  horizontalPressure: 4,
  verticalPressure: 5,  
  waveFrequencyX: 4,
  waveFrequencyY: 3,
  waveAmplitude: 2,
  shadows: 4,
  highlights: 7,
  colorBrightness: 1,
  colorSaturation: 0,
  wireframe: false,
  colorBlending: 7,
  backgroundColor: '#00A2FF',
  backgroundAlpha: 1,
  grainScale: 100,
  grainSparsity: 0,
  grainIntensity: 0.05,
  grainSpeed: 0.3,
  resolution: 0.5,
  yOffset: 48135.16655921936,
  yOffsetWaveMultiplier: 1.5,
  yOffsetColorMultiplier: 1.8,
  yOffsetFlowMultiplier: 2,
  flowDistortionA: 0.4,
  flowDistortionB: 3,
  flowScale: 3.3,
  flowEase: 0.53,
  flowEnabled: true,
  enableProceduralTexture: false,
  textureVoidLikelihood: 0.06,
  textureVoidWidthMin: 10,
  textureVoidWidthMax: 500,
  textureBandDensity: 0.8,
  textureColorBlending: 0.06,
  textureSeed: 333,
  textureEase: 0.75,
  proceduralBackgroundColor: '#003FFF',
  textureShapeTriangles: 20,
  textureShapeCircles: 15,
  textureShapeBars: 15,
  textureShapeSquiggles: 10,
  domainWarpEnabled: false,
  domainWarpIntensity: 0,
  domainWarpScale: 3,
  vignetteIntensity: 0,
  vignetteRadius: 0.8,
  fresnelEnabled: false,
  fresnelPower: 2,
  fresnelIntensity: 0.5,
  fresnelColor: '#FFFFFF',
  iridescenceEnabled: false,
  iridescenceIntensity: 0.5,
  iridescenceSpeed: 1,
  bloomIntensity: 0,
  bloomThreshold: 0.7,
  chromaticAberration: 0,
}

export function NeatGradientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const gradient = new NeatGradient({
      ref: canvasRef.current,
      ...gradientConfig,
    })

    const syncYOffset = () => {
      gradient.yOffset = window.scrollY || document.documentElement.scrollTop || 0
      requestAnimationFrame(syncYOffset)
    }

    const handleScroll = () => {
      gradient.yOffset = window.scrollY || document.documentElement.scrollTop || 0
    }

    window.addEventListener('scroll', handleScroll)
    let frameId = requestAnimationFrame(syncYOffset)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(frameId)
      if (typeof (gradient as any).destroy === 'function') {
        ;(gradient as any).destroy()
      }
    }
  }, [])

  return (
    <canvas
      id="gradient"
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
      style={{ width: '100%', height: '100%' }}
    />
  )
}
