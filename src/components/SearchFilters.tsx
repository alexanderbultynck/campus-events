interface SearchFiltersProps {
    query: string;
    category: string;
    onlyAvailable: boolean;
    onQueryChange: (value: string) => void;
    onCategoryChange: (value: string) => void;
    onAvailableChange: (value: boolean) => void;
}

export default function SearchFilters({ query, category, onlyAvailable, onQueryChange, onCategoryChange, onAvailableChange }: SearchFiltersProps) {
    return (
        <div className="filters">
            <div className="filter-field">
                <label htmlFor="activity-search">Zoek activiteit</label>
                <input
                    type="search"
                    name="activity-search"
                    id="activity-search"
                    value={query}
                    placeholder="Zoek op titel..."
                    onChange={(event) => onQueryChange(event.currentTarget.value)} />
            </div>
            <div className="filter-field">
                <label htmlFor="activity-category">Categorie</label>
                <select
                    name="activity-category"
                    id="activity-category"
                    value={category}
                    onChange={(event) => onCategoryChange(event.currentTarget.value)}>
                    <option value="all">Alle categorieën</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Sport">Sport</option>
                    <option value="Lezing">Lezing</option>
                    <option value="Studie">Studie</option>
                </select>
            </div>
            <div className="filter-field">
                <label htmlFor="checkbox" className="checkbox-field">
                    <input
                        type="checkbox"
                        name="checkbox"
                        id="checkbox"
                        checked={onlyAvailable}
                        onChange={(event) => onAvailableChange(event.currentTarget.checked)} />
                    Alleen activiteiten met vrije plaatsen
                </label>
            </div>
        </div>
    )
}