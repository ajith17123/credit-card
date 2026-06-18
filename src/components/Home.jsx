import { useState } from "react";
import "../assets/style/Home.css";

const CardLogos = ({ type }) => {

    const Chip = () => (

        <svg className="card-chip" viewBox="0 0 512 512">
            <path d="M416 96H96c-35.3 0-64 28.7-64 64v192c0 35.3 28.7 64 64 64h320c35.3 0 64-28.7 64-64V160c0-35.3-28.7-64-64-64zM96 128h128v64H64v-32c0-17.6 14.4-32 32-32zm160 64V128h128c17.6 0 32 14.4 32 32v32H256zM64 224h160v64H64v-64zm160 128v64H96c-17.6 0-32-14.4-32-32v-32h128zm192 32c0 17.6-14.4 32-32 32H256v-64h160v32zm0-64H256v-64h160v64zm32-160h-32v32h32v-32z"/>
        </svg>

    );

    const logos = {

        VISA: (
            <img
                className="network-logo"
                src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png"
                alt="Visa"
            />
        ),

        MASTERCARD: (
            <img
                className="network-logo mc"
                src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
                alt="MasterCard"
            />
        ),

        DISCOVER: (
            <img
                className="network-logo"
                src="https://upload.wikimedia.org/wikipedia/commons/5/57/Discover_Card_logo.svg"
                alt="Discover"
            />
        ),

        "CREDIT CARD": null

    };

    return (

        <div className="card-top-row">

            <Chip />

            <div className="brand-logo-container">

                {logos[type]}

            </div>

        </div>

    );

};

function Home() {

    const [number, setNumber] = useState("");

    const [name, setName] = useState("");

    const [date, setDate] = useState("");

    const [cvv, setCvv] = useState("");

    const [flip, setFlip] = useState(false);

    const [showSuccess, setShowSuccess] = useState(false);

    const [timeoutId, setTimeoutId] = useState(null);

    const handlePay = (e) => {

        e.preventDefault();

        if (timeoutId) {

            clearTimeout(timeoutId);

        }

        setShowSuccess(true);

        const id = setTimeout(() => {

            setShowSuccess(false);

            setTimeoutId(null);

        }, 4000);

        setTimeoutId(id);

    };

    const changeNumber = (e) => {

        let value = e.target.value.replace(/\D/g, "");

        value = value.substring(0,16);

        value = value.match(/.{1,4}/g)?.join(" ") || "";

        setNumber(value);

    };

    const changeDate = (e)=>{

        let value=e.target.value.replace(/\D/g,"");

        if(value.length>4){

            value=value.substring(0,4);

        }

        if(value.length>=3){

            value=value.substring(0,2)+"/"+value.substring(2);

        }

        setDate(value);

    };

    const changeCVV=(e)=>{

        let value=e.target.value.replace(/\D/g,"");

        value=value.substring(0,3);

        setCvv(value);

    };

    const cardType=()=>{

        if(number.startsWith("4")) return "VISA";

        if(number.startsWith("5")) return "MASTERCARD";

        if(number.startsWith("6")) return "DISCOVER";

        return "CREDIT CARD";

    };

        return (

        <>

            {showSuccess && (
                <div className="success-prompt">
                    <span className="success-icon">✓</span>
                    <span className="success-message">Payment received successfully.</span>
                </div>
            )}

            <div className="container">

                <div className="card-container">

                    <div className={`card-inner ${flip ? "flipped" : ""}`}>

                        {/* FRONT */}

                        <div className="card-front">

                            <CardLogos type={cardType()} />

                            <div className="bank-name">
                                 Payment Card
                             </div>

                            <div className="card-number-display courier-font">

                                {number || "•••• •••• •••• ••••"}

                            </div>

                            <div className="card-bottom">

                                <div className="card-holder-display">

                                    <span className="label">

                                        Card Holder

                                    </span>

                                    <div className="val">

                                        {name
                                            ? name.toUpperCase()
                                            : "FULL NAME"}

                                    </div>

                                </div>

                                <div className="card-expiry-display">

                                    <span className="label">

                                        Expires

                                    </span>

                                    <div className="val">

                                        {date || "MM/YY"}

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* BACK */}

                        <div className="card-back">

                            <div className="magnetic-strip"></div>

                            <div className="cvv-display">

                                <span className="label">

                                    CVV

                                </span>

                                <div className="cvv-box">

                                    {cvv || "***"}

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* FORM */}

                <form
                    className="payment-form"
                    onSubmit={handlePay}
                >

                    <h2 className="form-title">

                        Payment Details

                    </h2>

                    <div className="input-group">

                        <label>

                            Card Number

                        </label>

                        <input
                            type="text"
                            placeholder="1234 5678 1234 5678"
                            maxLength="19"
                            value={number}
                            onChange={changeNumber}
                        />

                    </div>

                    <div className="input-group">

                        <label>

                            Card Holder Name

                        </label>

                        <input
                            type="text"
                            placeholder="Card Holder Name"
                            value={name}
                            onChange={(e)=>setName(e.target.value)}
                            onFocus={() => setFlip(false)}
                        />

                    </div>

                    <div className="row">

                        <div className="input-group">

                            <label>

                                Expiry Date

                            </label>

                            <input
                                type="text"
                                placeholder="MM/YY"
                                maxLength="5"
                                value={date}
                                onChange={changeDate}
                            />

                        </div>

                        <div className="input-group">

                            <label>

                                CVV

                            </label>

                            <input
                                type="password"
                                placeholder="Enter CVV"
                                maxLength="3"
                                value={cvv}
                                onChange={changeCVV}
                                onFocus={()=>setFlip(true)}
                                onBlur={()=>setFlip(false)}
                            />

                        </div>

                    </div>

                    <button
                        className="submit-btn"
                        type="submit"
                    >

                        Pay Securely

                    </button>

                </form>

            </div>

        </>

    );

}

export default Home;