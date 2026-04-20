import styles from "./SearchField.module.css"

const SearchField = ({handleSearch}) => {
    return <div className={` w-100 `}>
          <input type="search" name="" className={`w-100 border rounded ${styles["searchfield"]} `} placeholder="Search Here" id="" onChange={(event)=>handleSearch(event)} />
        </div>
}

export default SearchField;