import backgroundImage from "../images/about.png";
import chairman from "../images/chairman.jpg";
import Page from "../Page/Page";
import eng from "../images/Fine-Engineering.png";
import neer from "../images/fine-neer.png";
import phar from "../images/Fine Pharma.png";
import home from "../images/fine-homes.png";
import abason from "../images/fine-abason.png";
import homie from "../images/Fine-Homes-International.png";
import fish from "../images/Fine-Fisheries.png";
import group from "../images/fine-group.png";

const About = () => {
  const goto = (url) => {
    window.open(url, '_blank');
  };

  return (
    <Page className="about">
      <div className="cover">
        <img src={backgroundImage} alt="Background" width={'100%'}/>
      </div>
      <div className="about__about py-24">
        <div className="container-sm container">
          <h1 className="t-24 t-center t-bold mb-20">About Fine Pharma Ltd</h1>
          <p className="t-16 t-justify my-20 line-height">
            Fine Pharma Ltd. is a Online & Offline model pharmacy in Bangladesh.
            Sister concern of Fine Group. Its business model is serving with the
            regulatory requirements of the Government of Bangladesh and legally
            allowed to sell and distribute medicine through online & offline. It
            is providing Medicine and other health care products HOME DELIVERY
            to your doorstep. You can order medicines on Fine Pharma by online.
            To get special discount for order from www.finepharmaltd.com.
          </p>
        </div>
      </div>

      <div className="member container-sm container">
        <div className="py-24">
          <div className="fine-message">
            <div>
              <img src={chairman} alt={chairman} className="w-max" />
            </div>
            <div>
              <h1 className="t-24 t-center t-bold mb-20">CHAIRMAN Message</h1>
              <p className="t-16 t-justify my-20 line-height">
                Great leadership is born out of the understanding of the needs
                of those who would be benefited by it” From a tiny beginning as
                a small developing company over 6 years ago to a group of
                companies, the evolution of Fine Group has carved a permanent
                niche for itself by adoption quality system standards in the
                country. Thanks to our valued clients and trusted partners who
                have constantly reposed their confidence in us, today Fine Group
                takes pride in being a premier real estate development company
                that has successfully turned the dreams of many more across the
                length and breadth of our country into reality. With a
                rock-solid foundation, a formidable past and a spirit charged
                with endless possibilities, the future of Bangladesh's one of
                the fastest growing Real Estate Developer is realities that will
                be nothing short of a dream come true.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="about__about py-24">
        <div className="container-sm container">
          <h1 className="t-24 t-center t-bold mb-20">Mission</h1>
          <div className="mission-grid g-16 mb-20">
            <p className="t-bold t-secondary no-wrap line-height">
              For Our Clients:
            </p>
            <p className="t-16 line-height t-justify">
              To offer a global touch, maintaining Bangladeshi culture in living
              and work places, with utmost uncompromising service to our clients
              and value for money.
            </p>
            <p className="t-bold t-secondary no-wrap line-height">
              For Our Investors:
            </p>
            <p className="t-16 line-height t-justify">
              ensure a smooth upward-reasonable trend of return on investment.
            </p>
            <p className="t-bold t-secondary no-wrap line-height">
              For Our Employees:
            </p>
            <p className="t-16 line-height t-justify">
              give employees a feeling of satisfaction by maximizing their
              potentials and providing means for their personal well-being and
              career development.
            </p>
          </div>
        </div>
      </div>

      <div className="member container-sm container">
        <div className="py-24">
          <h1 className="t-24 t-center t-bold mb-20">Vision</h1>
          <p className="t-16 t-justify my-20 line-height">
            To set Fine Group as an icon for both clients and competitors in the
            fields of innovation, product quality, service standard,
            profitability and community work.
          </p>
        </div>
      </div>

      <div className="about__about py-24">
        <div className="member container-sm container">
          <h1 className="t-24 t-center t-bold mb-20">About Fine Group</h1>
          <p className="t-16 t-justify my-20 line-height">
            Our slogan is “To Build Your Dream”. It is not only the slogan of
            our company but we really mean it. With this vision we have started
            our journey from March, 2015 and since then we are serving our
            honorable clients, landowner with their highest.
          </p>

          <p className="t-16 t-justify my-20 line-height">
            Fine Group is a fast-growing group of companies in Bangladesh. It is
            providing services to the public for houses, flat, apartments,
            constructions, consultant, Legal &Logistics support, medicine, and
            other health care products. Its business model is serving with the
            regulatory requirements of the Government of Bangladesh and legally
            allowed to sell and distribute products and services online &
            offline.
          </p>

          <p className="t-16 t-justify my-20 line-height">
            We open different wing for operate our task and provide better
            services to our client & landowner. Fine Home Ltd – Reputed Real
            estate Company, Fine Pharma Ltd – A online & Offline Model Pharmacy,
            Fineabason.com- Property buy & sale agent in Bangladesh, Fine
            Engineering Constructions & Consultant – Real estate construction
            and consultant firm, Fine Fisheries – a Fishery firm, Fine Homes
            International – a trade company, Vision Neer Ltd- a real estate
            company.
          </p>

          <p className="t-16 t-justify my-20 line-height">
            Since its inception, the company has experienced a series of success
            in its brief business history. Continuous improvement of its
            on-going technological change for the better has given the company
            its strong position in the market. Usage of quality materials with
            committed technical expertise supported by skilled labor force and
            supervised by extremely sincere management are responsible for the
            success of the company. This success would not have been possible
            without maintaining commitment, quality works, trust and sincere
            blessings of our clients and the relentless effort and commitment
            from our dedicated team
          </p>
        </div>
      </div>

      <div className="container-sm container">
        <div className="py-24">
          <div className="flex jutify-center column align-center">
            <img src={group} alt="" className="sis-cover mb-20" />
          </div>
          <div className="about__sis">
            <div
              className="center pointer"
              title="visit finehomesltd.com"
              onClick={goto.bind(null, "https://www.finehomesltd.com/")}
            >
              <img src={home} alt="" className="w-max" />
            </div>
            <div
              className="center pointer"
              title="visit fineabason.com"
              onClick={goto.bind(null, "https://www.fineabason.com/")}
            >
              <img src={abason} alt="" className="w-max" />
            </div>
            <div
              className="center pointer"
              title="visit finepharmaltd.com"
              onClick={goto.bind(null, "https://www.finepharmaltd.com/")}
            >
              <img src={phar} alt="" className="w-max" />
            </div>
            <div className="center">
              <img src={eng} alt="" className="w-max" />
            </div>
            <div
              className="center pointer"
              title="visit visionneer.com"
              onClick={goto.bind(null, "https://www.visionneer.com/")}
            >
              <img src={neer} alt="" className="w-max" />
            </div>
            <div className="center">
              <img src={fish} alt="" className="w-max" />
            </div>
            <div className="center">
              <img src={homie} alt="" className="w-max" />
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
};

export default About;
