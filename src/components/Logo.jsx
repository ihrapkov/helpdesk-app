import mainLogo from "../assets/img/react.svg";

function Logo() {
  return (
    <a href="#0">
      <div className="logo">
        <img src={mainLogo} alt="Hrapkov ILya" />
        <span>helpdesk</span>
      </div>
    </a>
  );
}

export default Logo;
