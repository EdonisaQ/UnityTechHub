import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import Login from "../Login";
import { useParams } from "react-router-dom";

export default function AdminLogin() {
  const { code } = useParams();
  const [valid, setValid] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkCode = async () => {
      if (!code) {
        setError(" Kodi mungon në URL!");
        setLoading(false);
        return;
      }

      const { data } = await supabase
        .from("Unity")
        .select("*")
        .eq("code", code)
        .eq("is_used", false)
        .maybeSingle();

      if (!data) {
        setError(" Kodi nuk ekziston ose është përdorur!");
        setLoading(false);
        return;
      }

      await supabase.from("Unity").update({ is_used: true }).eq("id", data.id);
      setValid(true);
      setLoading(false);
    };

    checkCode();
  }, [code]);

  if (loading) return <p className="text-white">Duke verifikuar kodin...</p>;
  if (error) return <p className="text-red-400">{error}</p>;

  return valid ? <Login /> : null;
}
