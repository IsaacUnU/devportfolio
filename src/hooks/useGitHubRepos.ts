import { useState, useEffect } from 'react'
import { fetchGitHubRepos } from '../services/githubService'
import { GitHubRepo } from '../models/GitHubRepo'

/**
 * Hook personalizado para obtener repositorios de GitHub
 * @param username - Nombre de usuario de GitHub (default: 'tu-usuario')
 * @param limit - Número máximo de repositorios (default: 6)
 */
import { GITHUB_USERNAME, GITHUB_REPOS_LIMIT } from '../config/constants'

export const useGitHubRepos = (
  username: string = GITHUB_USERNAME,
  limit: number = GITHUB_REPOS_LIMIT
) => {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadRepos = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await fetchGitHubRepos(username, limit)
        setRepos(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido')
      } finally {
        setLoading(false)
      }
    }

    if (username && username !== 'tu-usuario') {
      loadRepos()
    } else {
      setLoading(false)
    }
  }, [username, limit])

  return { repos, loading, error }
}
