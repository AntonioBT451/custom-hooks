import { useEffect, useState } from 'react';

const localCache: any = {};

interface useFetchState {
    data: any;
    isLoading: boolean;
    hasError: boolean;
    error: {
        code: number;
        message: string;
    };
}

const useFetch = (url: string) => {

    const [state, setstate] = useState<useFetchState>({
        data: '',
        isLoading: false,
        hasError: false,
        error: {
            code: 0,
            message: ''
        }
    });

    useEffect(() => {
        getFetch();

    }, [url]);

    const setLoadingState = () => {
        setstate({
            data: '',
            isLoading: true,
            hasError: false,
            error: {
                code: 0,
                message: ''
            }
        })
    };
    
    const getFetch = async () => {

        if (localCache[url]) {
            setstate({
                data: localCache[url],
                isLoading: false,
                hasError: false,
                error: {
                    code: 0,
                    message: ''
                }
            });
            return;
        }

        setLoadingState();

        const resp = await fetch(url);

        await new Promise(resolve => setTimeout(resolve, 1500));

        if (!resp.ok) {
            setstate({
                data: '',
                isLoading: false,
                hasError: true,
                error: {
                    code: resp.status,
                    message: resp.statusText
                }
            });
            return;
        }

        const data = await resp.json();

        setstate({
            data: data,
            isLoading: false,
            hasError: false,
            error: {
                code: 0,
                message: ''
            }
        });
        localCache[url] = data;
    }

    return {
        data: state.data,
        isLoading: state.isLoading,
        hasError: state.hasError,
    }

}

export default useFetch;
