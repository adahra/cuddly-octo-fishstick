import "../styles/globals.css"
import Layout from "../components/common/Layout"
import type { AppProps } from "next/app"
import type { DehydratedState } from "@tanstack/react-query"
import { useEffect } from "react"

let amplitudeInitialized = false

function MyApp({ Component, pageProps }: AppProps<{dehydratedState: DehydratedState}>) {
  useEffect(() => {
    if (amplitudeInitialized || typeof window === "undefined") {
      return
    }

    amplitudeInitialized = true
    void import("@amplitude/unified").then(({ initAll }) => {
      initAll(
        process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY || "AMPLITUDE_API_KEY",
        {
          fetchRemoteConfig: true,
          autocapture: {
            attribution: true,
            fileDownloads: true,
            formInteractions: true,
            pageViews: true,
            sessions: true,
            elementInteractions: true,
            networkTracking: true,
            webVitals: true,
            frustrationInteractions: true,
          },
          sessionReplay: {
            sampleRate: 1,
          },
        },
      )
    })
  }, [])

  return <Layout dehydratedState={pageProps.dehydratedState}>
    <Component {...pageProps} />
  </Layout>
}

export default MyApp
