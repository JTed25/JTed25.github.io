import { useState } from "react";
import marioImage from "../../../Front-end/Images/Mario en ik.jpg";

const emptyContact = {
    naam: "",
    email: "",
    bericht: "",
};

export default function WhoAmIPage() {
    const [contact, setContact] = useState(emptyContact);
    const [errors, setErrors] = useState({});
    const [feedback, setFeedback] = useState("");

    function updateContact(event) {
        const { name, value } = event.target;
        setContact(current => ({ ...current, [name]: value }));
    }

    function handleSubmit(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const nextErrors = {};

        if (!contact.naam.trim()) {
            nextErrors.naam = "Vul je naam in.";
        }

        if (!contact.email.trim()) {
            nextErrors.email = "Vul je e-mailadres in.";
        } else if (!form.elements.email.checkValidity()) {
            nextErrors.email = "Vul een geldig e-mailadres in.";
        }

        if (!contact.bericht.trim()) {
            nextErrors.bericht = "Vul een bericht in.";
        } else if (contact.bericht.trim().length < 10) {
            nextErrors.bericht = "Je bericht moet minimaal 10 tekens bevatten.";
        }

        setErrors(nextErrors);
        setFeedback("");

        if (Object.keys(nextErrors).length > 0) {
            return;
        }

        setFeedback("Bedankt! Het formulier is gevalideerd, maar er is nog geen verzendservice gekoppeld.");
        setContact(emptyContact);
    }

    return (
        <main className="page">
            <header className="page-heading">
                <div>
                    <p className="subtitle">Over mij</p>
                    <h1>Wie ben ik?</h1>
                    <p>Op deze pagina kun je meer over mij te weten komen.</p>
                </div>
            </header>

            <section className="about-card">
                <div>
                    <h2>Over mij</h2>
                    <p>Mijn naam is Juan Tedjaatmadja. Ik ben een tweedejaarsstudent op de Haagse Hogeschool.</p>
                    <p>
                        Mijn hobby&apos;s zijn gamen, films en series bekijken en manga lezen. Verder bekijk ik
                        ook anime. Mijn favoriete anime is Boku no Hero Academia (My Hero Academia).
                    </p>
                    <p>
                        Ik speel veel games zoals Super Mario, Pokémon en Sonic. Mijn favoriete game is
                        Super Smash Bros. Ultimate, omdat je met zoveel karakters kunt vechten.
                    </p>
                    <p>
                        Ik woon in Zoetermeer. <time dateTime="2004-08-25">Ik ben geboren op 25 augustus 2004.</time>
                    </p>
                    <p>Mijn favoriete eten is pizza en mijn favoriete kleur is rood.</p>
                    <p>
                        Ik ben sinds mijn jeugd Christen. Elke zondag ga ik naar de kerk en daarnaast doe ik
                        aan bijbelstudie. Elke woensdagavond bespreek ik met andere jongens de les van de
                        vorige preek.
                    </p>
                    <p>
                        Ik heb HBO-ICT gekozen omdat ik geïnteresseerd ben in gamen en programmeren.
                        Uiteindelijk heb ik gekozen voor de specialisatie Software Engineering, omdat ik
                        gamen leuk vind en programmeren interessant vind.
                    </p>
                </div>
                <img className="about-image" src={marioImage} alt="Juan en Mario" />
            </section>

            <section className="contact-section" aria-labelledby="contact-heading">
                <h2 id="contact-heading">Contact</h2>
                <p>Stuur een bericht om contact met mij te maken.</p>
                <form className="form" noValidate onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="contact-name">Naam</label>
                        <input
                            id="contact-name"
                            name="naam"
                            value={contact.naam}
                            onChange={updateContact}
                            aria-describedby={errors.naam ? "contact-name-error" : undefined}
                        />
                        {errors.naam && <span id="contact-name-error" className="error-message">{errors.naam}</span>}
                    </div>
                    <div className="field">
                        <label htmlFor="contact-email">E-mailadres</label>
                        <input
                            id="contact-email"
                            name="email"
                            type="email"
                            value={contact.email}
                            onChange={updateContact}
                            aria-describedby={errors.email ? "contact-email-error" : undefined}
                        />
                        {errors.email && <span id="contact-email-error" className="error-message">{errors.email}</span>}
                    </div>
                    <div className="field">
                        <label htmlFor="contact-message">Bericht</label>
                        <textarea
                            id="contact-message"
                            name="bericht"
                            rows={6}
                            value={contact.bericht}
                            onChange={updateContact}
                            aria-describedby={errors.bericht ? "contact-message-error" : undefined}
                        />
                        {errors.bericht && <span id="contact-message-error" className="error-message">{errors.bericht}</span>}
                    </div>
                    {feedback && <p className="success-message" role="status">{feedback}</p>}
                    <button className="button button-primary" type="submit">Verzenden</button>
                </form>
            </section>
        </main>
    );
}
