import Link from "next/link";

import { useEffect, useState } from "react";

export default function Page({ data }) {
  // const searchParams = useSearchParams();
  // const [code, setCode] = useState("");

  // useEffect(() => {
  //   if (code) {
  //     console.log("Got the code !");
  //     setCode(searchParams.get("code"));
  //   }
  // }, [searchParams.get("code")]);

  // console.log(code);

  const fetchUserData = async (code) => {
    try {
      const res = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          code,
          client_id: process.env.NEXT_PUBLIC_CLIENT_ID,
          client_secret: process.env.NEXT_PUBLIC_CLIENT_SECRET,
          redirect_uri: process.env.NEXT_PUBLIC_REDIRCT_URL,
          grant_type: "authorization_code",
        }),
      });

      const data = await res.json();

      if (!data?.access_token) {
        return {
          props: {
            data: "Authentication failed",
          },
        };
      }

      console.log("Access Token : ", data);

      const getuserInfo = await fetch(
        "https://www.googleapis.com/oauth2/v2/userinfo",
        {
          headers: {
            Authorization: `Bearer ${data?.access_token}`,
          },
        }
      );

      const userData = await getuserInfo.json();

      console.log("User Data : ", userData);
    } catch (error) {
      console.log("Error : ", error);
    }
  };

  useEffect(() => {
    if (!data) return;

    fetchUserData(data);
  }, []);

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <Link
        className="p-2"
        href={`https://accounts.google.com/o/oauth2/v2/auth?client_id=${process.env.NEXT_PUBLIC_CLIENT_ID}&redirect_uri=${process.env.NEXT_PUBLIC_REDIRCT_URL}&response_type=code&scope=profile%20email`}
      >
        Sign In With Google
      </Link>
    </div>
  );
}

export const getServerSideProps = async (context) => {
  const code = context?.query?.code || null;

  return {
    props: {
      data: code,
    },
  };
};
