export default function InfosPratiques() {
  return (
    <section className="practical-section section-wrap" aria-labelledby="practical-title">
      <div className="practical-heading">
        <img src="/favicon.svg" alt="" width="44" height="44" />
        <div>
          <p className="eyebrow">AVANT DE VENIR</p>
          <h2 id="practical-title">Infos pratiques</h2>
        </div>
      </div>
      <div className="practical-content">
        <p className="lieu">Campus ISTILE, Amphi A</p>
        <p>Retrouvez-nous les 18 et 19 mars 2027 pour deux journées dédiées aux technologies et aux idées.</p>
        <div className="question-field">
          <label htmlFor="question">Une question ?</label>
          <input id="question" name="question" type="text" placeholder="Écrivez votre question" />
        </div>
      </div>
    </section>
  );
}
