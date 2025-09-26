import { useState } from "react";
import CurrencySelect from "./CurrencySelect";

const ConventerForm = () => {
    const [amount, setaAmount] = useState(100);
    const [FromCurrency, SetFormCurrency] = useState("USD");
    const [TOCurrency, SetTOCurrency] = useState("INR");
    const [result, SetResult] = useState("");
    const [isloading, Setloading] = useState(false);

    const handleSwap = () => {
        const temp = FromCurrency;
        SetFormCurrency(TOCurrency);
        SetTOCurrency(temp);
    };

    const getExchangeRate = async () => {
        const API_KEY = import.meta.env.VITE_API_KEY;
        const API_URL = `https://api.exchangerate-api.com/v6/${API_KEY}/pair/${FromCurrency}/${TOCurrency}`;
        Setloading(true);
        try {
            const response = await fetch(API_URL);
            if (!response.ok) throw Error("Something went wrong!");
            const data = await response.json();
            const rate = (data.conversion_rate * amount).toFixed(2);
            SetResult(`${amount} ${FromCurrency} = ${rate} ${TOCurrency}`);
        } catch (error) {
            console.log(error);
        }finally{
            Setloading (false)
        }
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        getExchangeRate();
    };


    return (
        <div className="currency-conventer">
            <h2 className="conventer-title">Currency Conventer</h2>
            <form className="conventer-form" onSubmit={handleFormSubmit}>
                <div className="form-group">
                    <label className="form-label"> Enter amount</label>
                    <input
                        type="number"
                        className="form-input"
                        value={amount}
                        onChange={e => setaAmount(Number(e.target.value))}
                        required
                    />
                </div>
                <div className="form-currency-group">
                    <div className="form-section">
                        <label className="form-label">Form</label>
                        <CurrencySelect
                            selectedCurrency={FromCurrency}
                            handleCurrency={e => SetFormCurrency(e.target.value)}
                        />
                    </div>
                    <div className="swap-icon">
                        <button
                            type="button"
                            onClick={handleSwap}
                            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                            aria-label="Swap currencies"
                        >
                            <svg width="16" viewBox="0 0 20 19" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M19.13 11.66H.22a.22.22 0 0 0 0 .22v1.62a.22.22 0 0 0 .22.22h16.45l-3.92 4.94a.22.22 0 0 0 .17.35h1.97c.13 0 .25-.06.33-.16l4.59-5.78a.22.22 0 0 0-.17-.43ZM19.78 5.29H3.34L7.26.35a.22.22 0 0 0-.17-.35H5.94a.22.22 0 0 0-.17.07L.78 5.41a.22.22 0 0 0 .17.35h18.83a.22.22 0 0 0 .22-.22V5.51a.22.22 0 0 0-.22-.22Z"
                                    fill="#fff"
                                ></path>
                            </svg>
                        </button>
                    </div>
                    <div className="form-section">
                        <label className="form-label">To</label>
                        <CurrencySelect
                            selectedCurrency={TOCurrency}
                            handleCurrency={e => SetTOCurrency(e.target.value)}
                        />
                    </div>
                </div>
                <button type="submit" className= {`${isloading ? "loading" : ""} submit-button`}>Get Exchenge Rate</button>
                <p className="exchage-rate-result">{ isloading ? "Getting exchange rate..." : result}</p>
            </form>
        </div>
    );
};

export default ConventerForm;