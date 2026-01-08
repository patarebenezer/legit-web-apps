import { STORAGE_KEYS, storage } from 'src';

export const hasRoleAccess = (module: string) => {
  const listModules: string[] =
    storage.getStorage(STORAGE_KEYS.ACL_MODULES) || [];
  const accessModule = listModules.find(keyAccess => keyAccess === module);

  return accessModule !== undefined;
};

export const listRoleAccess = (targeAccess: string[]) => {
  const listModules: string[] =
    storage.getStorage(STORAGE_KEYS.ACL_MODULES) || [];

  const allPresent = targeAccess.some(value => listModules?.includes(value));

  return allPresent;
};
