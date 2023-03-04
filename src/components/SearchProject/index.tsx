import { MagnifyingGlass } from 'phosphor-react'
import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import { SearchContainer, SearchInput } from './styles'

interface SearchProjectProps {
  setValue: Dispatch<SetStateAction<string>>
  value: string
}

export const SearchProject = ({ setValue, value }: SearchProjectProps) => {
  const [isFocus, setIsFocus] = useState(false)

  return (
    <SearchContainer
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      focus={isFocus}
      onFocus={() => setIsFocus(true)}
      onBlur={() => setIsFocus(false)}
    >
      <label htmlFor="search">
        <MagnifyingGlass />
      </label>

      <SearchInput
        type="search"
        name="search"
        id="search"
        placeholder="Ex: nome ou tecnologia..."
        onChange={({ target }) => setValue(target.value)}
        value={value}
      />
    </SearchContainer>
  )
}
