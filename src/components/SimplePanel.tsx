import React from 'react';
import { PanelProps } from '@grafana/data';
import { SimpleOptions } from 'types';
import { css, cx } from '@emotion/css';
import { useStyles2, useTheme2 } from '@grafana/ui';
interface Props extends PanelProps<SimpleOptions> {}

//interface for data point
interface ChartDataPoint {
  label: string;
  value: number;
}

// we define styles using css from emotion
const getStyles = () => {
  return {
    // for the main wrapper 
    wrapper: css`
      font-family: Open Sans;
      position: relative;
    `,
    // for the svg element
    svg: css`
      position: absolute;
      top: 0;
      left: 0;
    `,
    // for the text box at the bottom
    textBox: css`
      position: absolute;
      bottom: 0;
      left: 0;
      padding: 10px;
    `,
  };
};

// here we work with react functional component which has props as options and data from datasource
export const SimplePanel: React.FC<Props> = ({ options, data, width, height, fieldConfig, id }) => {
  const theme = useTheme2();
  // use the styles defined above
  const styles = useStyles2(getStyles);


  const flightinf: ChartDataPoint[] = React.useMemo(() => {
    // here we check whether data.series exists and has length
    if (!data.series || data.series.length === 0) {
      return []; 
    }

    // massive to have transformed data
    const result: ChartDataPoint[] = [];
    
    // here we loop through each series in data and get labels and values
    for (const series of data.series) {
      const fields = series.fields; 
      
      // here we look for the field with labels as states , we check it by field name  as state or by string type 
      const labelField = fields.find(
        (f) => f.name.toLowerCase() === 'state' || f.type === 'string'
      );
      // here we look for the field with values as prices, we check it  by field name as price or by number type 
      const valueField = fields.find(
        (f) => f.name.toLowerCase() === 'price' || (f.type === 'number' && f.name.toLowerCase().includes('price'))
      );

      // and if we have both label and value we transform the data(to the string and number )
      if (labelField && valueField) {
        for (let i = 0; i < labelField.values.length; i++) {
          result.push({
            label: String(labelField.values.get(i)), 
            value: Number(valueField.values.get(i)), 
          });
        }
      }
    }

    return result; 
  }, [data]); 

  // providing there is no such data we show a message to the user
  if (flightinf.length === 0) {
    return (
      <div
        className={cx(
          styles.wrapper,
          css`
            width: ${width}px;
            height: ${height}px;
            display: flex;
            align-items: center;
            justify-content: center;
          `
        )}
      >
        <div style={{ color: theme.colors.text.secondary }}>
          There is no available data for you
        </div>
      </div>
    );
  }
  
// here we look at the dimensions and calculate the graph area(width and height,padding etc.)

  const padding = 60;
  const graphWidth = width - padding * 2;
  const graphHeight = height - padding * 2;
  const maxprice = Math.max(...flightinf.map((d) => d.value));
  const minprice = Math.min(...flightinf.map((d) => d.value));
  const pricerange = maxprice - minprice || 1;
  const avgValue = flightinf.reduce((sum, d) => sum + d.value, 0) / flightinf.length;
  // here we calculate y axis for line of average value 
  const avgY = height - padding - ((avgValue - minprice) / pricerange) * graphHeight;
  const barWidth = graphWidth / flightinf.length - 10;

  return (
    <div
      className={cx(
        styles.wrapper,
        css`
          width: ${width}px;
          height: ${height}px;
        `
      )}
    >
      <svg
        className={styles.svg}
        width={width}
        height={height}
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
      >
        
        {/*heading */}
        <text
          x={width / 2}             
          y={20}                     
          textAnchor="middle"        
          fill={theme.colors.text.primary}  
          fontSize="16"
          fontWeight="bold"
          fontFamily="Arial"
        >
          Flight prices in different states
        </text>
        
        {/* subtitle*/}
        <text
          x={width / 2}
          y={40}                    
          textAnchor="middle"
          fill={theme.colors.text.secondary}  
          fontSize="12"              
          fontFamily="Arial"
        >
          Manushko Polina 2025680042
        </text>

        {/* x axis) */}
        <line
          x1={padding}               
          y1={height - padding}     
          x2={width - padding}       
          y2={height - padding}
          stroke={theme.colors.border.medium}  
          strokeWidth="2"
        />
        {/* y axis */}
        <line
          x1={padding}
          y1={padding}             
          x2={padding}
          y2={height - padding}      
          stroke={theme.colors.border.medium}
          strokeWidth="2"
        />

        {/* bars of the chart */}
        {flightinf.map((stateinf, index) => {
          const x = padding + index * (graphWidth / flightinf.length) + 5;
          const barHeight = ((stateinf.value - minprice) / pricerange) * graphHeight;
          const y = height - padding - barHeight;

          return (
            <g key={index}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={theme.colors.primary.main}  
                opacity={0.8}                     
              />
              
              {/* text above the bar */}
              <text
                x={x + barWidth / 2}             
                y={y - 5}                        
                textAnchor="middle"
                fill={theme.colors.text.primary}
                fontSize="11"
                fontFamily="Arial"
                fontWeight="bold"
              >
                {stateinf.value.toFixed(0)}       
              </text>

              {/* text below the bar */}
              <text
                x={x + barWidth / 2}
                y={height - padding + 25}        
                textAnchor="middle"
                fill={theme.colors.primary.main} 
                fontFamily="Arial"     
                fontSize="11"
                transform={`rotate(-35, ${x + barWidth / 2}, ${height - padding + 25})`}  
              >
                {stateinf.label}                     
              </text>
            </g>
          );
        })}

        {/* line of the average value */}
        <line
          x1={padding}                   
          y1={avgY}                      
          x2={width - padding}           
          y2={avgY}
          stroke="#FF69B4"              
          strokeWidth="2"
          strokeDasharray="0"
        />
        
        {/* label for this line*/}
        <text 
          x={width - padding + 3}        
          y={avgY + 5}                   
          fill="#FF69B4"                
          fontSize="11" 
          fontFamily="Arial"
          fontWeight="bold"
        >
          Avg: {avgValue.toFixed(0)} 
        </text>

        {/* labels on y axis*/}
        <text 
          x={padding - 10}               
          y={padding}                    
          textAnchor="end"               
          fill={theme.colors.text.secondary} 
          fontSize="10" 
          fontFamily="Arial"
        >
          {maxprice.toFixed(0)}          
        </text>
        <text 
          x={padding - 10} 
          y={height - padding}          
          textAnchor="end" 
          fill={theme.colors.text.secondary} 
          fontSize="10" 
          fontFamily="Arial"
        >
          {minprice.toFixed(0)}         
        </text>
      </svg>

      <div className={styles.textBox}>
        {options.showSeriesCount && (
          <div data-testid="simple-panel-series-counter">Number of series: {data.series.length}</div>
        )}
        
      </div>
    </div>
  );
};
