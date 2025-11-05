import { useEffect, useState } from "react";
import { logoutUser } from "../authSlice";
import axiosClient from "../utils/axiosClient";
import { NavLink } from 'react-router'; // Fixed import
import { useSelector,useDispatch } from "react-redux";

function Homepage() {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const [problem, setProblems] = useState([]);
    const [solvedProblem, setSolvedProblem] = useState([]);
    const [filters, setFilters] = useState({
        difficulty: 'all',
        tag: 'all',
        status: 'all'
    });

    useEffect(() => {
        const fetchproblem = async () => {
            try {
                const { data } = await axiosClient.get('/problem/getAllProblem');
                setProblems(data);
            }catch (error) {
                console.error("Error fetching problems : ", error);
            }
        };

        const fetchSolvedProblem = async () => {
            try {
                const { data } = await axiosClient.get('/problem/problemSolvedByUser');
                setSolvedProblem(data);
            }catch (error) {
                console.error("Error fetching Solved Problem : ", error);
            }
        };

        fetchproblem();
        if (user) fetchSolvedProblem();
    }, [user]);

    const handleLogout = () => {
        dispatch(logoutUser());
        setSolvedProblem([]);  // clear soved problem on logout
    };

    const filteredProblem = problem.filter(problem => {
        const difficultyMatch = filters.difficulty === 'all' || problem.difficulty === filters.difficulty;
        const tagMatch = filters.tag === 'all' || problem.tag === filters.tag;
        const statusMatch = filters.status === 'all' || solvedProblem.some(sp => sp._id === problem._id);

        return difficultyMatch && tagMatch && statusMatch;
    });

    return(
        <div>
            <div className=" mx-auto flex justify-between items-center bg-amber-600 p-2 ">
                <div><NavLink to= "/">Leetcode</NavLink></div>
                <div >
                    <div>
                        {user?.firstname}
                    </div>
                    <ul>
                        <li>
                            <button onClick={handleLogout}>Logout</button>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto flex justify-around items-center p-3  bg-blue-300 m-3 rounded-2xl">
                <select
                    className="select select-bordered rounded-2xl"
                    value={filters.status}
                    onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                >
                    <option value="all">All Problems</option>
                    <option value="solved">Solved problem</option>
                </select>

                <select
                    className="select select-bordered rounded-2xl"
                    value={filters.difficulty}
                    onChange={(e)=>setFilters({...filters,difficulty:e.target.value})}
                >
                    <option value="all">All Difficulties</option>
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                </select>

                <select
                    className="select select-bordered rounded-2xl"
                    value={filters.tag}
                    onChange={(e)=>setFilters({...filters,tag:e.target.value})}
                >
                    <option value="all">All Tags</option>
                    <option value="array">array</option>
                    <option value="linked list">Linked List</option>
                    <option value="graph">Graph</option>
                    <option value="dp">Dp</option>
                    <option value="tree">Tree</option>
                    <option value="math">Math</option>
                    <option value="string">String</option>

                </select>
            </div>

            {/* problem list */}
            <div>
                {filteredProblem.map((problem) => (
                    <div key={problem._id} className="card">
                        <div className="card-body ">
                            <div className="flex justify-between items-center">
                                <h2 className="card-title">
                                    <NavLink to={`/problem/${problem._id}`}>
                                        {problem.title}
                                    </NavLink>
                                </h2>
                                {solvedProblem.some(sp => sp._id === problem._id) && (
                                    <div>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                            <circle cx="12" cy="12" r="3"></circle>
                                        </svg>
                                        solved
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-2">
                                <div className={`badge ${getDifficultyBadgeColor(problem.difficulty)}`}>{problem.difficulty}</div>
                                <div className="badge badge-info">{problem.tags}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

const getDifficultyBadgeColor = (difficulty) => {
  switch (difficulty.toLowerCase()) {
    case 'easy': return 'badge-success';
    case 'medium': return 'badge-warning';
    case 'hard': return 'badge-error';
    default: return 'badge-neutral';
  }
};

export default Homepage
