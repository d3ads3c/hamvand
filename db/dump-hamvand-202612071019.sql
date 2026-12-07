--
-- PostgreSQL database dump
--

\restrict HJGikxUj78fOrKSQmcYlDIThghvw2uzhRef4ce5LJJUNXO0TcHdxIlcutbuzwsa

-- Dumped from database version 18.7 (Debian 18.7-1)
-- Dumped by pg_dump version 18.7 (Debian 18.7-1)

-- Started on 2026-12-07 10:19:08 UTC

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 220 (class 1259 OID 24599)
-- Name: campaigns; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.campaigns (
    id integer CONSTRAINT campains_id_not_null NOT NULL,
    name text CONSTRAINT campains_name_not_null NOT NULL,
    "desc" text CONSTRAINT campains_desc_not_null NOT NULL,
    target integer DEFAULT 0 CONSTRAINT campains_target_not_null NOT NULL,
    donated integer DEFAULT 0 CONSTRAINT campains_donated_not_null NOT NULL,
    start_date timestamp with time zone CONSTRAINT campains_start_date_not_null NOT NULL,
    end_date timestamp with time zone CONSTRAINT campains_end_date_not_null NOT NULL,
    status character varying CONSTRAINT campains_status_not_null NOT NULL,
    slug text CONSTRAINT campains_slug_not_null NOT NULL,
    img text NOT NULL
);


ALTER TABLE public.campaigns OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 24598)
-- Name: campains_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.campains_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.campains_id_seq OWNER TO postgres;

--
-- TOC entry 3530 (class 0 OID 0)
-- Dependencies: 219
-- Name: campains_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.campains_id_seq OWNED BY public.campaigns.id;


--
-- TOC entry 228 (class 1259 OID 24964)
-- Name: customers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.customers (
    id integer NOT NULL,
    phone character varying NOT NULL,
    red_date timestamp with time zone NOT NULL,
    status character varying NOT NULL,
    sub text NOT NULL
);


ALTER TABLE public.customers OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 24963)
-- Name: customers_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.customers_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.customers_id_seq OWNER TO postgres;

--
-- TOC entry 3531 (class 0 OID 0)
-- Dependencies: 227
-- Name: customers_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.customers_id_seq OWNED BY public.customers.id;


--
-- TOC entry 224 (class 1259 OID 24926)
-- Name: gallary; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.gallary (
    id integer NOT NULL,
    title character varying NOT NULL,
    "desc" character varying,
    link text NOT NULL,
    status character varying NOT NULL,
    views integer DEFAULT 0
);


ALTER TABLE public.gallary OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 24925)
-- Name: gallary_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.gallary_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.gallary_id_seq OWNER TO postgres;

--
-- TOC entry 3532 (class 0 OID 0)
-- Dependencies: 223
-- Name: gallary_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.gallary_id_seq OWNED BY public.gallary.id;


--
-- TOC entry 226 (class 1259 OID 24946)
-- Name: otp; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.otp (
    id integer NOT NULL,
    phone character varying NOT NULL,
    code integer NOT NULL,
    status character varying NOT NULL
);


ALTER TABLE public.otp OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 24945)
-- Name: otp_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.otp_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.otp_id_seq OWNER TO postgres;

--
-- TOC entry 3533 (class 0 OID 0)
-- Dependencies: 225
-- Name: otp_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.otp_id_seq OWNED BY public.otp.id;


--
-- TOC entry 222 (class 1259 OID 24909)
-- Name: poyesh; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.poyesh (
    id integer NOT NULL,
    title character varying NOT NULL,
    "desc" text NOT NULL,
    status text NOT NULL,
    serial text NOT NULL,
    slug text NOT NULL
);


ALTER TABLE public.poyesh OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 24908)
-- Name: poyesh_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.poyesh_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.poyesh_id_seq OWNER TO postgres;

--
-- TOC entry 3534 (class 0 OID 0)
-- Dependencies: 221
-- Name: poyesh_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.poyesh_id_seq OWNED BY public.poyesh.id;


--
-- TOC entry 3346 (class 2604 OID 24602)
-- Name: campaigns id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.campaigns ALTER COLUMN id SET DEFAULT nextval('public.campains_id_seq'::regclass);


--
-- TOC entry 3353 (class 2604 OID 24967)
-- Name: customers id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.customers ALTER COLUMN id SET DEFAULT nextval('public.customers_id_seq'::regclass);


--
-- TOC entry 3350 (class 2604 OID 24929)
-- Name: gallary id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.gallary ALTER COLUMN id SET DEFAULT nextval('public.gallary_id_seq'::regclass);


--
-- TOC entry 3352 (class 2604 OID 24949)
-- Name: otp id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.otp ALTER COLUMN id SET DEFAULT nextval('public.otp_id_seq'::regclass);


--
-- TOC entry 3349 (class 2604 OID 24912)
-- Name: poyesh id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.poyesh ALTER COLUMN id SET DEFAULT nextval('public.poyesh_id_seq'::regclass);


--
-- TOC entry 3516 (class 0 OID 24599)
-- Dependencies: 220
-- Data for Name: campaigns; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.campaigns (id, name, "desc", target, donated, start_date, end_date, status, slug, img) FROM stdin;
\.


--
-- TOC entry 3524 (class 0 OID 24964)
-- Dependencies: 228
-- Data for Name: customers; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.customers (id, phone, red_date, status, sub) FROM stdin;
\.


--
-- TOC entry 3520 (class 0 OID 24926)
-- Dependencies: 224
-- Data for Name: gallary; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.gallary (id, title, "desc", link, status, views) FROM stdin;
\.


--
-- TOC entry 3522 (class 0 OID 24946)
-- Dependencies: 226
-- Data for Name: otp; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.otp (id, phone, code, status) FROM stdin;
\.


--
-- TOC entry 3518 (class 0 OID 24909)
-- Dependencies: 222
-- Data for Name: poyesh; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.poyesh (id, title, "desc", status, serial, slug) FROM stdin;
\.


--
-- TOC entry 3535 (class 0 OID 0)
-- Dependencies: 219
-- Name: campains_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.campains_id_seq', 1, false);


--
-- TOC entry 3536 (class 0 OID 0)
-- Dependencies: 227
-- Name: customers_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.customers_id_seq', 1, false);


--
-- TOC entry 3537 (class 0 OID 0)
-- Dependencies: 223
-- Name: gallary_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.gallary_id_seq', 1, false);


--
-- TOC entry 3538 (class 0 OID 0)
-- Dependencies: 225
-- Name: otp_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.otp_id_seq', 1, false);


--
-- TOC entry 3539 (class 0 OID 0)
-- Dependencies: 221
-- Name: poyesh_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.poyesh_id_seq', 1, false);


--
-- TOC entry 3355 (class 2606 OID 24617)
-- Name: campaigns campains_pk; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.campaigns
    ADD CONSTRAINT campains_pk PRIMARY KEY (id);


--
-- TOC entry 3365 (class 2606 OID 24976)
-- Name: customers customers_pk; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.customers
    ADD CONSTRAINT customers_pk PRIMARY KEY (id);


--
-- TOC entry 3367 (class 2606 OID 24978)
-- Name: customers customers_unique; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.customers
    ADD CONSTRAINT customers_unique UNIQUE (phone);


--
-- TOC entry 3361 (class 2606 OID 24938)
-- Name: gallary gallary_pk; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.gallary
    ADD CONSTRAINT gallary_pk PRIMARY KEY (id);


--
-- TOC entry 3363 (class 2606 OID 24957)
-- Name: otp otp_pk; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.otp
    ADD CONSTRAINT otp_pk PRIMARY KEY (id);


--
-- TOC entry 3357 (class 2606 OID 24922)
-- Name: poyesh poyesh_pk; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.poyesh
    ADD CONSTRAINT poyesh_pk PRIMARY KEY (id);


--
-- TOC entry 3359 (class 2606 OID 24924)
-- Name: poyesh poyesh_unique; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.poyesh
    ADD CONSTRAINT poyesh_unique UNIQUE (serial);


-- Completed on 2026-12-07 10:19:08 UTC

--
-- PostgreSQL database dump complete
--

\unrestrict HJGikxUj78fOrKSQmcYlDIThghvw2uzhRef4ce5LJJUNXO0TcHdxIlcutbuzwsa

