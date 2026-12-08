import { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../css/HomeHeadVideo.module.css";
import videoSrc from "../assets/854515-hd_1280_720_30fps.mp4";

export default function HomeHeadVideo() {
  const videoRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.log("Autoplay was prevented:", error);
      });
    }
  }, []);

  return (
    <div className={styles.homeheadvideocontainer}>
      <video ref={videoRef} src={videoSrc} autoPlay muted loop playsInline />
      <button
        type="button"
        onClick={() => navigate("/dashboard")}
        className={styles.explorebtn}
      >
        Explore
      </button>
    </div>
  );
}
