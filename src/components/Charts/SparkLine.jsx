import React from 'react'
import { SparklineAreaData } from '../../data/dummy'
import {SparklineComponent, Inject , SparklineTooltip} from '@syncfusion/ej2-react-charts'

const SparkLine = ({id,bgColor, currentColor, color, data, type}) => {
  return (
    <div>
      <span className=' hidden'>o</span>
    <SparklineComponent
        id={id}
        height='80px'
        width='250px'
        lineWidth={1}
        valueType="Numeric"
        fill={color}
        border={{ color: currentColor, width: 2 }}
        tooltipSettings={{
          visible: true,
          // eslint-disable-next-line no-template-curly-in-string
          format: '${x} : data ${yval}',
          trackLineSettings: {
            visible: true,
          },
        }}
        markerSettings={{ visible: ['All'], size: 2.5, fill: currentColor }}
        dataSource={data}
        xName="x"
        yName="yval"
        type={type}
      >
        <Inject services={[SparklineTooltip]} />
      </SparklineComponent>
      <button style={{backgroundColor: bgColor}} className={`p-2 text-white rounded-[10px] mt-5`}>Download Report</button>
      </div>
  )
}

export default SparkLine
