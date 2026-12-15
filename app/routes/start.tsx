import { Navigate } from "react-router";
import { defaultLocale } from "../config/locales.ts";

export default function Start() {
  return <Navigate replace to={`/${defaultLocale}`} />;
}
