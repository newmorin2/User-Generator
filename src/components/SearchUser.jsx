function SearchUsers({ search, setSearch, dropdown, setDropdown, countries }) {
    return (
        <div className="card search-card border-0 shadow-sm rounded-4 p-3 p-md-4 mb-4">

            <div className="row g-3 align-items-end">

                {/* Search Input */}
                <div className="col-12 col-md-7">
                    <label className="form-label fw-semibold">
                        Search users
                    </label>

                    <input
                        type="text"
                        value={search}
                        placeholder="Search by first or last name..."
                        onChange={(event) => setSearch(event.target.value)}
                        className="form-control form-control-lg search-input"
                    />
                </div>

                {/* Country Dropdown */}
                <div className="col-12 col-md-5">
                    <label className="form-label fw-semibold">
                        Filter by country
                    </label>

                    <select
                        value={dropdown}
                        className="form-select form-select-lg"
                        onChange={(event) => setDropdown(event.target.value)}
                    >
                        <option value="All">All Countries</option>

                        {countries.map((country) => (
                            <option key={country} value={country}>
                                {country}
                            </option>
                        ))}
                    </select>
                </div>

            </div>
        </div>
    )
}

export default SearchUsers