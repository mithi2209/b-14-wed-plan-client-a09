

import { authClient } from "../auth-client";



const getClientJwtToken = async (): Promise<string> => {

  const { data, error } = await authClient.token();

  console.log(data?.token);

  if (error || !data?.token) {
    throw new Error("Failed to retrieve JWT token.");
  }

  return data.token;
  
};

export default getClientJwtToken;