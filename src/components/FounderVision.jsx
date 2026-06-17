import xrayImage from "../assets/xray-optimized.jpg";
import prototypeImage from "../assets/engineering-prototype-optimized.jpg";

function FounderVision() {
  return (
    <section className="founder-section" id="founder">
      <div className="founder-content founder-content-editorial">
        <div className="founder-heading">
          <p className="eyebrow">Founder Vision</p>
          <h2>The problem became personal.</h2>
          <p className="founder-context">
            Years of screen-heavy work turned posture from an abstract topic
            into a personal problem.
          </p>
        </div>

        <div className="founder-narrative">
          <figure className="founder-xray">
            <img
              src={xrayImage}
              alt="Founder cervical spine X-ray"
              width="900"
              height="739"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              The diagnosis came first.
              <br />
              The product came later.
            </figcaption>
          </figure>

          <div className="founder-prototype-step">
            <p>The first experiment.</p>
            <figure className="founder-prototype">
              <img
                src={prototypeImage}
                alt="Early Reaxis engineering prototype"
                width="1000"
                height="664"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>

          <p className="founder-realization">
            Awareness was never the challenge.
            <br />
            Consistency was.
          </p>
        </div>
      </div>
    </section>
  );
}

export default FounderVision;
