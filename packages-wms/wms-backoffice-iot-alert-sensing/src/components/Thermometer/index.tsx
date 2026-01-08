import React, { useEffect } from 'react' // Import React
import { animated, useSpring } from 'react-spring'
import styled from 'styled-components'

interface ThermometerProps {
  value?: number
  goal?: number
}

const applySeparator = (num: number, locale?: string) => {
  return new Intl.NumberFormat(locale).format(num)
}

const toSiNumber = (val: number | string) => {
  const value = +val
  let si: number = value
  let symbol = ''

  if (value >= 1e9) {
    si = value / 1e9
    symbol = 'G'
  } else if (value >= 1e6) {
    si = value / 1e6
    symbol = 'M'
  } else if (value >= 1e3) {
    si = value / 1e3
    symbol = 'K'
  }
  const price = applySeparator(si)
  return `${price}${symbol}`
}

const Container = styled.div`
  background: rgba(0, 0, 0, 0.1);
  display: flex;
  width: 25px;
  border-radius: 50px;
  padding: 6px;
  padding-top: 16px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
`

const Base = styled.div`
  width: 15px;
  height: 15px;
  background: #fc0;
  border-radius: 50px;
`

const Line = styled(animated.div)`
  min-height: 105px;
  width: 7px;
  background-image: linear-gradient(rgb(147, 0, 0), #fc0);
  border-radius: 50px;
  margin-bottom: -10px;
  position: relative;
`

const Ticks = styled.div`
  position: absolute;
  background-image: linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.3) 10%, transparent 10%);
  background-size: 5px 20px;
  background-repeat: repeat-y;
  width: 100%;
  height: 100%;
`

const Thermometer: React.FC<ThermometerProps> = ({ value = 0.0, goal = 0 }) => {
  const [spring, set] = useSpring(() => ({ value }))
  console.log(value)

  useEffect(() => {
    set({ value })
  }, [value, set])

  const getMaskImage = () => {
    return spring.value.interpolate(
      (val: any) =>
        `linear-gradient(rgba(0, 0, 0, 0.25), rgba(0, 0, 0, 0.25) ${(1 - val) * 100}%, black ${
          (1 - val) * 100
        }%, black)`
    )
  }

  return (
    <>
      <Container>
        <Line
          style={{
            WebkitMaskImage: getMaskImage()
          }}
        >
          <Ticks />
        </Line>
        <Base />
      </Container>
    </>
  )
}

export default Thermometer
