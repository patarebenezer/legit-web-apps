import React from 'react'

import SunburstChart from 'sunburst-chart'

import fromKapsule from 'react-kapsule'
import * as d3 from 'd3'

export interface Node {
  __dataNode?: DataNode
  name?: string
  children?: Node[]
  [key: string]: any
}

export interface DataNode {
  data: Node
  id: number
  value: number
  depth: number
  height: number
  parent: DataNode | null
  children?: DataNode[]
  x0?: number
  y0?: number
  x1?: number
  y1?: number
}

const ReactSunburst = fromKapsule<{
  width: number
  height: number
  excludeRoot: boolean
  label: string
  size: string
  color: any
  centerRadius: number
  minSliceAngle: number
  radiusScaleExponent: number
  tooltipContent: (node: Node, dataNode: DataNode) => string
  data(): Node
}>(SunburstChart, {
  methodNames: ['focusNode']
})

export interface IProps {
  data: any
}

const color = d3.scaleOrdinal(d3.schemeAccent)
const Chart: React.FC<IProps> = ({ data }) => (
  <ReactSunburst
    width={350}
    height={350}
    excludeRoot
    label='name'
    size='size'
    color={(d: any, parent: any) => color(parent ? parent?.data?.name : null)}
    centerRadius={0.3}
    minSliceAngle={0.2}
    radiusScaleExponent={0.7}
    tooltipContent={node => `${node.itemName ? node.itemName : ''}  `}
    data={data}
  />
)

export default Chart
