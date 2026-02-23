import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { UserData } from '../types/profile-types';
// export const apiURL = 'https://myq-kj7lt.ondigitalocean.app';

export const apiURL = 'http://192.168.100.43:3000';
export const heygenAPIkey =
  'sk_V2_hgu_kfg68VXIsUq_jvnkPCQ3PV8aHceto2DBteZyTRkWiJRE';
export const heygenVideoAPIkey =
  'sk_V2_hgu_kfg68VXIsUq_jvnkPCQ3PV8aHceto2DBteZyTRkWiJRE';
export const avatarID = 'Graham_ProfessionalLook_public';
export const maleavatarID = 'Graham_ProfessionalLook2_public';
export const femaleavatarID = 'Marianne_ProfessionalLook2_public';
export const openAIAPIKey =
  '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';

export const getAvatarID = () => {
  const { userdata } = useSelector((state: RootState) => state.auth) as {
    userdata: UserData;
  };
  if (userdata?.selectedCoach === 'male') {
    return maleavatarID;
  } else if (userdata?.selectedCoach === 'female') {
    return femaleavatarID;
  }
  return avatarID;
};
