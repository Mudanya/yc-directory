'use client'
import Link from "next/link"


const SearchFormReset = () => {
    const reset = () => {
        const form = document.querySelector('.search-form') as HTMLFormElement;
        if(form) form.reset();
    }
  return (
    <button className="search-btn text-white" onClick={reset}>
        <Link href="/"> X </Link>
    </button>
  )
}

export default SearchFormReset