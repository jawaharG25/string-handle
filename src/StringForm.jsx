// src/StringForm.jsx
import React, { useState } from 'react';

// Function to process all required string operations
const processStrings = (name, address) => {
    // Helper function for capitalizing the first letter
    const capitalize = (str) => {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    };

    return {
        // --- Name Operations ---
        originalName: name,
        paddedStart: name.padStart(10, '*'),
        paddedEnd: name.padEnd(12, '-'),
        reversedName: name.split('').reverse().join(''),
        capitalizedName: capitalize(name),
        nameAsArray: name.split(''), // Creates an array of characters
        
        // --- Address Operations ---
        originalAddress: address,
        splitAddress: address.split(/[,;]/).map(s => s.trim()), // Split by comma OR semicolon
        includesStreet: address.toLowerCase().includes('street') ? 'Yes' : 'No',
        startsWithNumber: /^\d/.test(address) ? 'Yes' : 'No', // Regex: starts with a digit
        endsWithPeriod: address.trim().endsWith('.') ? 'Yes' : 'No', // Trim to ignore spaces
        replacedRoad: address.replace(/Road/gi, 'Rd.'), // 'gi' for global and case-insensitive
    };
};

// Component to display a single result row
const ResultRow = ({ label, value }) => (
    <div className="result-row">
        <span className="result-label">{label}:</span>
        <span className="result-value">{
            Array.isArray(value) ? `[${value.join(', ')}]` : String(value)
        }</span>
    </div>
);

const StringForm = () => {
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [results, setResults] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const processedResults = processStrings(name, address);
        setResults(processedResults);
    };

    return (
        <div className="container">
            <h2 className="form-title">MY DETAILS FORM</h2>

            <form onSubmit={handleSubmit} className="input-form">
                <label className="input-label" htmlFor="name">Name:</label>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input-field"
                />

                <label className="input-label" htmlFor="address">Address:</label>
                <textarea
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="input-field textarea-field"
                    rows="3"
                ></textarea>

                <button type="submit" className="process-button">
                    Process Strings
                </button>
            </form>

            {results && (
                <div className="results-panel">
                    <h3>String Manipulation Results</h3>

                    {/* --- Name Results --- */}
                    <div className="results-section">
                        <h4>For Name:</h4>
                        <ResultRow label="Original Name" value={results.originalName} />
                        <ResultRow label={`Padded (start to 10, ${results.paddedStart.slice(0, 1)}):`} value={results.paddedStart} />
                        <ResultRow label={`Padded (end to 12, ${results.paddedEnd.slice(-1)}):`} value={results.paddedEnd} />
                        <ResultRow label="Reversed Name" value={results.reversedName} />
                        <ResultRow label="Capitalized Name" value={results.capitalizedName} />
                        <ResultRow label="Name as Array" value={results.nameAsArray} />
                    </div>

                    {/* --- Address Results --- */}
                    <div className="results-section">
                        <h4>For Address:</h4>
                        <ResultRow label="Original Address" value={results.originalAddress} />
                        <ResultRow label="Split by , or ;" value={results.splitAddress} />
                        <ResultRow label="Includes 'Street'?" value={results.includesStreet} />
                        <ResultRow label="Starts with number?" value={results.startsWithNumber} />
                        <ResultRow label="Ends with period?" value={results.endsWithPeriod} />
                        <ResultRow label="Replace 'Road' with 'Rd.'" value={results.replacedRoad} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default StringForm;