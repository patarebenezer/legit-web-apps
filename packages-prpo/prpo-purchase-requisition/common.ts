interface IField {
  id: number,
  auth_object_id: number,
  object_id: string,
  object_name: string,
  object_text: string,
  object_type: string,
  is_visible: boolean,
  is_enable: boolean,
  is_mandatory: boolean
}

export function isVisible(fieldData: any, params: any) {
  const visibleField = fieldData && fieldData.find((x: IField) => x.object_id === params)?.is_visible
  return visibleField !== undefined ? visibleField : true
}
export function isMandatory(fieldData: any, params: any) {
  let result = {}
  const mandatory = fieldData && fieldData.find((x: IField) => x.object_id === params)?.is_mandatory
  if (mandatory) result = { required: 'This is required' }
  return result;
}

export function isEnable(fieldData: any, params: any) {
  const enableField = fieldData && fieldData.find((x: IField) => x.object_id === params)?.is_enable
  return enableField !== undefined ? !enableField : false
}
