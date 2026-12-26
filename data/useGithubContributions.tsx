import useSWR from 'swr'
import { fetcher } from '@/utils/fetcher'

export const useGithubContributions = () => {
  const { data, error, mutate } = useSWR(
    '/api/github',
    (url: string) => fetcher(url),
    { revalidateOnFocus: false, revalidateOnReconnect: false }
  )

  return {
    data: data?.data,
    error: error ?? data?.message,
    loading: !data && !error,
    mutate,
  }
}
