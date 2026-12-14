import { useTranslation } from "react-i18next";

const useDir = () => {
  const { i18n } = useTranslation();
  const isRtl = i18n.dir() === "rtl";
  return { isRtl, dir: isRtl ? "rtl" : "ltr" };
};

export default useDir;