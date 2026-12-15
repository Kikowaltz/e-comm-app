import { Link } from "react-router-dom";

function SummaryCard({ label, value, alert, to }) {
    const content = (
        <div
            className={`border-2 rounded-lg p-4 transition-colors ${
                alert ? "border-red-300 bg-red-50" : "border-cyan-500 bg-white"
            } ${to ? "hover:border-cyan-900 cursor-pointer" : ""}`}
        >
            <p className="text-sm text-gray-500">{label}</p>
            <p
                className={`text-2xl font-bold mt-1 ${
                    alert ? "text-red-600" : "text-cyan-600"
                }`}
            >
                {value}
            </p>
        </div>
    );

    return to ? <Link to={to}>{content}</Link> : content;
}
export default SummaryCard;