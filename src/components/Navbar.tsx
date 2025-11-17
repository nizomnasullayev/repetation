import Select from 'react-select';

type Props = {
    dark: boolean;
    onToggleDark: () => void;
    search: string;
    setSearch: (v: string) => void;
    cities: string[];
    selectedCities: string[];
    setSelectedCities: (v: string[]) => void;
};

export default function Navbar({
    dark,
    onToggleDark,
    search,
    setSearch,
    cities,
    selectedCities,
    setSelectedCities,
}: Props) {
    const cityOptions = cities.map(city => ({ value: city, label: city }));

    return (
        <nav className={`navbar navbar-expand-lg ${dark ? "navbar-dark bg-dark" : "navbar-light bg-light"}`}>
            <div className="container-fluid">
                <a className="navbar-brand fw-bold" href="#">Users Dashboard</a>

                <div className="d-flex align-items-center gap-2">
                    <div className="input-group me-2" style={{ minWidth: 240 }}>
                        <span className="input-group-text"><i className="bi bi-search"></i></span>
                        <input
                            className="form-control"
                            placeholder="Search username..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div style={{ minWidth: 200 }}>
                        <Select
                            isMulti
                            options={cityOptions}
                            value={cityOptions.filter(option => selectedCities.includes(option.value))}
                            onChange={(selected) =>
                                setSelectedCities(selected.map(option => option.value))
                            }
                            placeholder="Select cities..."
                            classNamePrefix="react-select"
                        />
                    </div>

                    <button className="btn btn-outline-secondary" onClick={onToggleDark}>
                        {dark ? (
                            <>
                                <i className="bi bi-sun-fill"></i> Light
                            </>
                        ) : (
                            <>
                                <i className="bi bi-moon-stars"></i> Dark
                            </>
                        )}
                    </button>
                </div>
            </div>
        </nav>
    );
}