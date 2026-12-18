"use client"

import { useEffect, useRef } from "react"

interface DonutDatum {
  name: string
  value: number
}

interface AmChartsDonutProps {
  data: DonutDatum[]
  colors: string[]
  label: string
}

export function AmChartsDonut({ data, colors, label }: AmChartsDonutProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let root: import("@amcharts/amcharts5").Root | undefined
    let cancelled = false

    const renderChart = async () => {
      const [am5, am5percent] = await Promise.all([
        import("@amcharts/amcharts5"),
        import("@amcharts/amcharts5/percent"),
      ])

      if (cancelled || !containerRef.current) return

      root = am5.Root.new(containerRef.current)
      const chart = root.container.children.push(
        am5percent.PieChart.new(root, {
          innerRadius: am5.percent(66),
          radius: am5.percent(90),
          paddingTop: 4,
          paddingBottom: 4,
          paddingLeft: 0,
          paddingRight: 0,
        }),
      )
      const series = chart.series.push(
        am5percent.PieSeries.new(root, {
          valueField: "value",
          categoryField: "name",
          alignLabels: false,
        }),
      )

      series.get("colors")?.set("colors", colors.map((color) => am5.color(color)))
      series.slices.template.setAll({
        stroke: am5.color(0xffffff),
        strokeWidth: 3,
        tooltipText: "{category}: {value}",
        toggleKey: "none",
      })
      series.labels.template.set("forceHidden", true)
      series.ticks.template.set("forceHidden", true)
      series.data.setAll(data)
      series.appear(500, 50)
      chart.appear(500, 50)
    }

    void renderChart()

    return () => {
      cancelled = true
      root?.dispose()
    }
  }, [data, colors])

  return <div ref={containerRef} role="img" aria-label={label} className="h-[300px] w-full" />
}
