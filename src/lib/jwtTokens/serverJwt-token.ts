


import { auth } from "../auth";
import { headers } from "next/headers";


const getServerJwtToken = async () => {
    
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session;
};

export default getServerJwtToken;