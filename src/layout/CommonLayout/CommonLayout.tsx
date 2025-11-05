import Header from "../../components/Header/Header"
import type { ReactNode } from "react"

const CommonLayout = ({ children }: { children?: ReactNode }) => {
  return (
    <div className="w-full px-6 pt-6">
      <Header />
      {children}
    </div>
  )
}

export default CommonLayout
