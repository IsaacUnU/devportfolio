import { GitHubRepo } from '../models/GitHubRepo'

const GITHUB_API_BASE = 'https://api.github.com'

/**
 * Obtiene los repositorios públicos de un usuario de GitHub
 * @param username - Nombre de usuario de GitHub
 * @param limit - Número máximo de repositorios a retornar (default: 6)
 * @returns Array de repositorios de GitHub
 */
export const fetchGitHubRepos = async (
  username: string,
  limit: number = 6
): Promise<GitHubRepo[]> => {
  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/users/${username}/repos?sort=updated&per_page=${limit}`
    )

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`)
    }

    const data: GitHubRepo[] = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching GitHub repos:', error)
    // Retornar array vacío en caso de error para no romper la UI
    return []
  }
}
