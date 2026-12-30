import { useEffect, useState } from "react"

function UserGenerator(){
    const [users,setUsers] = useState([])
    const countries = [...new Set(users.map((user)=> user.location.country))]
    const [error,setError] = useState('')
    const [loading,setLoading] = useState(true)
    const [search,setSearch] = useState('')
    const [dropdown,setDropdown] = useState('All')

    useEffect(()=>{
        async function fetchUsers() {
            try{
            const response = await fetch('https://randomuser.me/api/?results=10')

             if(!response.ok){
                throw new Error('Could not fetch users')
             }

            const data = await response.json()
            setUsers(data.results)

            }catch(error){
                setError(error.message)
            }finally{
                setLoading(false)
            }
        }   
        fetchUsers()
    },[])

    async function generateUsers() {
        const response = await fetch('https://randomuser.me/api/?results=10')

        if(!response.ok){
            throw new Error('Could not generate new users')
        }

        const data = await response.json()
        setUsers(data.results)
    }

    const filteredUsers = users.filter((user)=>{
        const searchUser = `${user.name.first} ${user.name.last}`.toLowerCase().includes(search.toLowerCase())
        const dropUser = dropdown === 'All' || user.location.country === dropdown
        return searchUser && dropUser
    })

    return(
        <div className="user-generator">
            {/* Hero Section */}
            <div className="container py-5">
                <div className="text-center mb-5">
                    <h1 className="fw-bold display-5 mb-3">
                        Discover People.
                    </h1>

                    <p className="text-secondary fs-5 mx-auto hero-description">
                        Generate random profiles, explore different people
                        and discover users from around the world.
                    </p>

                    <button
                        className="btn btn-primary btn-lg rounded-pill px-4 mt-3"
                        onClick={generateUsers}
                        disabled={loading}
                    >
                        {loading ? 'Generating...' : '+ Generate New Users'}
                    </button>
                </div>

                {/* Search and Filter Section */}
                <div className="card search-card shadow-sm rounded-4 p-3 p-md-4 mb-5">

                    <div className="row g-3 align-items-end">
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

                {/* Results Heading */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h4 className="fw-bold mb-1">Explore Users</h4>
                        <p className="text-secondary mb-0">
                            Browse generated profiles
                        </p>
                    </div>
                </div>

                {/* Loading and Error Messages */}
                {loading && (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary mb-3"></div>
                        <p className="text-secondary">Loading user profiles...</p>
                    </div>
                )}
                {error && (
                    <div className="alert alert-danger rounded-3">
                        {error}
                    </div>
                )}

                {/* No Results */}
                {!loading && !error && filteredUsers.length === 0 && (
                    <div className="text-center py-5">
                        <h5 className="fw-bold">No users found</h5>
                        <p className="text-secondary">
                            Try searching for another name or country.
                        </p>
                    </div>
                )}

                {/* User Cards */}
                {!loading && !error && (
                    <div className="row g-4">

                        {filteredUsers.map((user) => (
                            <div className="col-12 col-sm-6 col-lg-4" key={user.login.uuid}>
                                <div className="card user-card h-100 border-0 shadow-sm rounded-4 p-4">
                                    <div className="text-center">

                                        <img
                                            src={user.picture.large}
                                            alt={`${user.name.first} ${user.name.last}`}
                                            className="user-avatar mb-3"
                                        />
                                        <h5 className="fw-bold mb-1">
                                            {user.name.first} {user.name.last}
                                        </h5>
                                        <p className="text-secondary small">
                                            {user.location.country}
                                        </p>

                                    </div>

                                    <hr />

                                    <div className="user-info">

                                        <div className="mb-3">
                                            <small className="text-secondary d-block">
                                                EMAIL ADDRESS
                                            </small>
                                            <span className="small fw-medium">
                                                {user.email}
                                            </span>
                                        </div>

                                        <div className="row">

                                            <div className="col-6">
                                                <small className="text-secondary d-block">
                                                    AGE
                                                </small>
                                                <span className="fw-semibold">
                                                    {user.dob.age} years
                                                </span>
                                            </div>

                                            <div className="col-6">
                                                <small className="text-secondary d-block">
                                                    GENDER
                                                </small>
                                                <span className="fw-semibold text-capitalize">
                                                    {user.gender}
                                                </span>
                                            </div>
                                        </div>

                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>
                )}

                {/* Footer */}
                <div className="text-center mt-5 pt-4 border-top">
                    <p className="text-secondary small">
                        User Generator · Discover people from around the world.
                    </p>
                </div>

            </div>
        </div>
    )
}
export default UserGenerator