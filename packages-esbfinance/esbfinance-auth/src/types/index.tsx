export interface IStateAuth {
  userData: UserData;
  token: Token;
  listMenu: ListMenu[];
  action: string;
  isLogin: boolean;
}

export interface ListMenu {
  menu_id: number,
  menu_name: string,
  menu_url: string,
  menu_icon: string,
  menu_order: string,
  is_visible: boolean,
  parent_menu_id: string | null,
  parent_menu: string | null,
  sub_menu: ListMenu[]
}

export interface UserData {
  userid: number | null,
  username: string,
  userfullname: string,
  useremail: string,
  usertype: string,
  token: string,
  dept_code: string,
  role_id: string,
}

export interface Token {
  refresh_token: string;
  token_type: string;
  access_token: string;
  expires_in: number;
  error_description: string;
  error: string;
}

export interface IToken {
  token: string;
}
