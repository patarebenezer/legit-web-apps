interface IProps {
  children: React.ReactNode
}

function Bootstrap(props: IProps) {
  // useEffect(() => {
  //   if (transId!! && branchCode!! && companyCode!!) {
  //     dispatch(bootActions.BootstrapSetTransID({ transId, branchCode, companyCode, deviceId: device }))
  //   }
  // }, [branchCode, companyCode, device, deviceId, dispatch, transId])

  // useEffect(() => {
  //   if (!isFetching && isSuccess) {
  //     dispatch(CoreutilActions.AuthSetToken(Session?.data?.data?.token))
  //   }
  // }, [Session?.data?.data?.token, dispatch, isFetching, isSuccess])

  return <>{props.children}</>
}

export default Bootstrap
